import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  joined: false,
  name: '',
  currentQ: null,
  selected: null,
  submitted: false,
  results: null,
  remainingSeconds: null,
  liveResults: null,
  students: [],
  pastPolls: [],
};

// Add joinTeacher thunk
export const joinTeacher = createAsyncThunk('poll/joinTeacher', async (_, { rejectWithValue }) => {
  return new Promise((resolve) => {
    // Assuming socket.emit is handled elsewhere
    resolve();
  });
});

export const joinStudent = createAsyncThunk('poll/joinStudent', async (name, { rejectWithValue }) => {
  return new Promise((resolve, reject) => {
    // socket.emit('joinStudent', { name }, (res) => { ... }); // Move to Socket.js
    // Placeholder for now
    if (!name) reject(rejectWithValue('Name required'));
    else resolve(name);
  });
});

export const submitAnswer = createAsyncThunk('poll/submitAnswer', async ({ name, selectedIndex }, { rejectWithValue }) => {
  return new Promise((resolve, reject) => {
    // socket.emit('submitAnswer', { name, selectedIndex }, (res) => { ... }); // Move to Socket.js
    resolve();
  });
});

export const createQuestion = createAsyncThunk('poll/createQuestion', async (data, { rejectWithValue }) => {
  return new Promise((resolve, reject) => {
    // socket.emit('new-question', data, (res) => { ... }); // Move to Socket.js
    resolve();
  });
});

export const endPoll = createAsyncThunk('poll/endPoll', async (_, { rejectWithValue }) => {
  return new Promise((resolve) => {
    // socket.emit('endPoll', () => resolve()); // Move to Socket.js
    resolve();
  });
});

export const removeStudent = createAsyncThunk('poll/removeStudent', async (name, { rejectWithValue }) => {
  return new Promise((resolve) => {
    // socket.emit('removeStudent', { name }, () => resolve()); // Move to Socket.js
    resolve();
  });
});

export const fetchPolls = createAsyncThunk('poll/fetchPolls', async (_, { rejectWithValue }) => {
  const response = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/polls`);
  if (!response.ok) throw new Error('Failed to fetch polls');
  return response.json();
});

const pollSlice = createSlice({
  name: 'poll',
  initialState,
  reducers: {
    updatePollState: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(joinStudent.fulfilled, (state, action) => {
        state.joined = true;
        state.name = action.payload;
      })
      .addCase(joinStudent.rejected, (state) => {
        state.joined = false;
      })
      .addCase(submitAnswer.fulfilled, (state) => {
        state.submitted = true;
      })
      .addCase(createQuestion.fulfilled, (state) => {
        // Handled by socket events
      })
      .addCase(endPoll.fulfilled, (state) => {
        state.currentQ = null;
      })
      .addCase(removeStudent.fulfilled, (state) => {
        // Handled by socket events
      })
      .addCase(fetchPolls.fulfilled, (state, action) => {
        state.pastPolls = action.payload;
      })
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state) => {
          // Handle loading if needed
        }
      )
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action) => {
          alert(action.payload || 'An error occurred');
        }
      );
  },
});

export const { updatePollState } = pollSlice.actions;
export default pollSlice.reducer;