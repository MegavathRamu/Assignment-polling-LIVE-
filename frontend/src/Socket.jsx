import { io } from 'socket.io-client';
import { updatePollState } from './PollMangement/PollSlice';

const socket = io(process.env.REACT_APP_SERVER_URL || 'http://localhost:5000');


export const socketMiddleware = (store) => {
  const dispatch = store.dispatch;

  store.subscribe(() => {
    const state = store.getState();
    if (state.poll.joinTeacherFulfilled) {
      socket.emit('joinTeacher');
    } else if (state.poll.joinStudentFulfilled) {
      socket.emit('joinStudent', { name: state.poll.name }, (res) => {
        if (!res.ok) dispatch(updatePollState({ joined: false }));
      });
    } else if (state.poll.submitAnswerFulfilled) {
      socket.emit('submitAnswer', { name: state.poll.name, selectedIndex: state.poll.selected });
    } else if (state.poll.createQuestionFulfilled) {
      socket.emit('new-question', {
        question: state.poll.currentQ?.question,
        options: state.poll.currentQ?.options,
        timeLimit: state.poll.currentQ?.timeLimit,
      });
    } else if (state.poll.endPollFulfilled) {
      socket.emit('endPoll');
    } else if (state.poll.removeStudentFulfilled) {
      socket.emit('removeStudent', { name: state.poll.students.find(s => s === state.poll.removeStudentName) });
    }
  });

  // Socket event listeners
  socket.on('newQuestion', (q) => dispatch(updatePollState({ currentQ: q })));
  socket.on('pollResults', (r) => dispatch(updatePollState({ liveResults: r })));
  socket.on('pollEnded', (data) => {
    dispatch(updatePollState({ results: data.results, currentQ: null }));
  });
  socket.on('studentList', (list) => dispatch(updatePollState({ students: list })));
  socket.on('removed', () => dispatch(updatePollState({ joined: false, name: '' })));
  socket.on('chatMessage', (msg) => alert(`${msg.from}: ${msg.message}`));

  return (next) => (action) => {
    return next(action);
  };
};

export { socket };