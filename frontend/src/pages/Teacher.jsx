
import React, { useEffect, useState } from 'react';
import { socket } from '../Socket';
import ResultsBar from '../components/ResultsBar';
import './Teacher.css';

export default function Teacher() {
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [timeLimit, setTimeLimit] = useState(60);
  const [currentQ, setCurrentQ] = useState(null);
  const [liveResults, setLiveResults] = useState(null);
  const [students, setStudents] = useState([]);
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(null);

  const isPollPending = currentQ && !currentQ.startedAt;
  const isPollActive = currentQ && currentQ.startedAt;

  useEffect(() => {
    socket.connect();
    socket.emit('joinTeacher');
    socket.on('studentList', (list) => setStudents(list || []));
    socket.on('newQuestion', (q) => { setCurrentQ(q); setLiveResults(null); });
    socket.on('pollResults', (results) => setLiveResults(results));
    socket.on('pollEnded', ({ results }) => { setLiveResults(results); setCurrentQ(null); });
    return () => { socket.disconnect(); };
  }, []);

  const changeOption = (i, val) => {
    const newOptions = [...options];
    newOptions[i] = val;
    setOptions(newOptions);
  };
  
  const addOption = () => setOptions([...options, '']);
  const removeOption = (i) => {
    setOptions(options.filter((_, idx) => idx !== i));
    if (correctAnswerIndex === i) { setCorrectAnswerIndex(null); }
  };

  const createQuestion = async () => {
    const filteredOptions = options.map(o => o.trim()).filter(o => o);
    if (!questionText.trim() || filteredOptions.length < 2) { return alert('Enter a question and at least 2 options.'); }
    if (correctAnswerIndex === null) { return alert('Please select a correct answer.'); }

    const pollData = {
      question: questionText.trim(),
      options: filteredOptions,
      timeLimit: Number(timeLimit) || 60,
      correctAnswerIndex: correctAnswerIndex,
    };

    try {
      const response = await fetch('http://localhost:5000/api/teacher/poll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pollData),
      });
      if (!response.ok) { throw new Error('Failed to save the poll.'); }
      socket.emit('new-question', pollData);
      setQuestionText('');
      setOptions(['', '']);
      setCorrectAnswerIndex(null);
    } catch (error) {
      alert(error.message);
    }
  };

  const startPoll = () => socket.emit('start-poll');
  const endPoll = () => socket.emit('endPoll');
  const removeStudent = (name) => {
    if (window.confirm(`Remove ${name}?`)) { socket.emit('removeStudent', { name }); }
  };

  return (
    <div className="teacher-container">
      <h2 className="teacher-header">Teacher Panel</h2>
      <div className="teacher-section">
        <div className="teacher-column">
          <h3 className="teacher-subheader">Create Poll</h3>
          <input
            className="teacher-input"
            placeholder="Question"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
          />
          <div>
            <h4 className="teacher-subheader">Options (Select the correct one)</h4>
            {options.map((o, i) => (
              <div key={i} className="teacher-option-row">
                <input
                  type="radio"
                  name="correct-answer"
                  checked={correctAnswerIndex === i}
                  onChange={() => setCorrectAnswerIndex(i)}
                  style={{ marginRight: '10px', transform: 'scale(1.5)' }}
                />
                <input
                  className="teacher-input"
                  value={o}
                  onChange={(e) => changeOption(i, e.target.value)}
                  placeholder={`Option ${i + 1}`}
                />
                {options.length > 2 && <button className="teacher-button secondary" onClick={() => removeOption(i)}>Remove</button>}
              </div>
            ))}
            <button className="teacher-button primary" onClick={addOption}>Add Option</button>
          </div>
          <div style={{ marginTop: 10 }}>
            <label>Time limit (seconds): </label>
            <input
              className="teacher-time-input"
              type="number"
              value={timeLimit}
              onChange={(e) => setTimeLimit(e.target.value)}
            />
          </div>
          <div style={{ marginTop: 12 }}>
            <button className="teacher-button primary" onClick={createQuestion} disabled={!!currentQ}>Create Poll</button>
            <button className="teacher-button primary" onClick={startPoll} disabled={!isPollPending}>Start Poll</button>
            <button className="teacher-button secondary" onClick={endPoll} disabled={!isPollActive}>End Poll</button>
          </div>
          <div className="teacher-student-list">
            <h4 className="teacher-subheader">Connected Students ({students.length})</h4>
            <ul>
              {students.map((s) => (
                <li key={s} className="teacher-student-item">
                  {s} <button className="teacher-button secondary" onClick={() => removeStudent(s)}>Remove</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="teacher-column">
          <h3 className="teacher-subheader">Live / Latest Results</h3>
          {currentQ || liveResults ? (
            <div>
              <strong>{currentQ?.question || liveResults?.options.join(', ')}</strong>
              {liveResults && (
                <div style={{ margin: '12px 0', fontSize: '18px' }}>
                  <span style={{ color: '#28a745', fontWeight: 'bold' }}>Correct: {liveResults.correct || 0}</span>
                  <span style={{ color: '#dc3545', fontWeight: 'bold', marginLeft: '20px' }}>Incorrect: {liveResults.incorrect || 0}</span>
                </div>
              )}
              <div style={{ marginTop: 8 }}>
                {(liveResults?.options || currentQ?.options)?.map((opt, i) => (
                  <ResultsBar
                    key={i}
                    option={opt}
                    percent={liveResults?.percentages?.[i] || 0}
                    count={liveResults?.counts?.[i] || 0}
                    isCorrect={i === (currentQ?.correctAnswerIndex ?? liveResults?.correctAnswerIndex)}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div><strong className="teacher-result-header">No active question</strong></div>
          )}
        </div>
      </div>
    </div>
  );
}