import { configureStore } from '@reduxjs/toolkit';
import pollReducer from '../PollMangement/PollSlice';
import { socketMiddleware } from '../Socket';

export const store = configureStore({
  reducer: {
    poll: pollReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(socketMiddleware),
});