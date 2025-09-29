

import React, { useEffect, useState, useCallback } from 'react';
import { socket } from '../Socket';
import ResultsBar from '../components/ResultsBar';
import './Student.css';


export default function Student() {
  const [name, setName] = useState(() => localStorage.getItem('student_name') || '');
  const [joined, setJoined] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [currentQ, setCurrentQ] = useState(null);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(null);

  const isPollActive = currentQ && currentQ.startedAt;

  const handleNewQuestion = useCallback((q) => {
    setCurrentQ(q);
    setSelected(null);
    setSubmitted(false);
    setResults(null);
    if (q.startedAt) {
      const endsAt = q.startedAt + q.timeLimit * 1000;
      const update = () => setRemainingSeconds(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));
      update();
      const interval = setInterval(update, 500);
      socket.once('pollEnded', () => {
        clearInterval(interval);
        setRemainingSeconds(null);
      });
    } else {
      setRemainingSeconds(null);
    }
  }, []);

  useEffect(() => {
    socket.on('newQuestion', handleNewQuestion);
    socket.on('pollResults', (r) => { if (r?.counts) setResults(r); });
    socket.on('pollEnded', ({ results }) => { setResults(results); setCurrentQ(null); setSubmitted(true); });
    socket.on('removed', () => {
      alert('Removed by teacher');
      setJoined(false);
      setName('');
      localStorage.removeItem('student_name');
      socket.disconnect();
    });
    return () => {
      socket.off('newQuestion');
      socket.off('pollResults');
      socket.off('pollEnded');
      socket.off('removed');
    };
  }, [handleNewQuestion]);

  const handleJoin = async () => {
    if (!name.trim()) return alert('Please enter your name.');
    setIsJoining(true);
    try {
      const response = await fetch('http://localhost:5000/api/student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (!response.ok) { throw new Error('Could not register student.'); }

      if (!socket.connected) { socket.connect(); }
      socket.emit('joinStudent', { name: name.trim() }, (res) => {
        setIsJoining(false);
        if (res?.ok) {
          localStorage.setItem('student_name', name.trim());
          setJoined(true);
        } else {
          alert(res?.error || 'Could not join live session.');
        }
      });
    } catch (error) {
      alert(error.message);
      setIsJoining(false);
    }
  };
  
  const submitAnswer = () => {
    if (selected === null) return alert('Select an option');
    socket.emit('submitAnswer', { selectedIndex: selected }, (res) => {
      if (res?.ok) setSubmitted(true);
      else alert(res?.error || 'Failed to submit');
    });
  };

  return (
    <div className="student-container">
      <h2 className="student-header">Student Panel</h2>
      {!joined ? (
        <div className="student-join-section">
          <input
            placeholder="Enter display name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="student-input"
          />
          <button onClick={handleJoin} disabled={isJoining} className="student-button">
            {isJoining ? 'Joining...' : 'Join'}
          </button>
        </div>
      ) : (
        <div>
          <p className="student-joined-info">Joined as: <strong>{name}</strong></p>
          {currentQ ? (
            <div className="student-question">
              <h3>{currentQ.question}</h3>
              {isPollActive ? (
                <div className="student-time-left">Time left: {remainingSeconds ?? currentQ.timeLimit}s</div>
              ) : (
                <div className="student-time-left">Waiting for teacher to start the poll...</div>
              )}
              <ul className="student-options">
                {currentQ.options.map((o, i) => (
                  <li key={i} className="student-option">
                    <label>
                      <input
                        type="radio"
                        name="opt"
                        checked={selected === i}
                        onChange={() => setSelected(i)}
                        disabled={!isPollActive || submitted}
                      />
                      <span>{o}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <button disabled={!isPollActive || submitted} onClick={submitAnswer} className="student-submit-button">
                {submitted ? 'Answered' : 'Submit Answer'}
              </button>
            </div>
          ) : (
            <div className="student-no-question">
              <h3>No active question</h3>
              {results?.counts && (
                <div>
                  <h4 className="student-results-header">Latest Results</h4>
                  {results.options?.map((opt, i) => (
                    <ResultsBar
                      key={i}
                      option={opt}
                      percent={results.percentages[i] || 0}
                      count={results.counts[i]}
                      isCorrect={i === results.correctAnswerIndex}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}