
const students = [];
let currentQuestion = null;
let results = null;

function pollSocket(io) {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Teacher joins
    socket.on("joinTeacher", () => {
      socket.isTeacher = true;
      socket.emit("studentList", students.map(s => s.name));
      if (currentQuestion) {
        socket.emit("newQuestion", currentQuestion);
        if (results) socket.emit("pollResults", results);
      }
    });

    // Student joins the live session
    socket.on("joinStudent", ({ name }, callback) => {
      if (students.find(s => s.name.toLowerCase() === name.trim().toLowerCase())) {
         return callback({ ok: false, error: "Name already taken for this session" });
      }
      const newStudent = { id: socket.id, name: name.trim() };
      students.push(newStudent);
      socket.studentName = newStudent.name;

      if (currentQuestion) {
        socket.emit("newQuestion", currentQuestion);
      }
      callback({ ok: true });
      io.emit("studentList", students.map(s => s.name));
    });

    // Teacher creates a new question for the live session
    socket.on("new-question", (data) => {
      if (!socket.isTeacher) return;
      currentQuestion = { ...data, startedAt: null };
      results = {
        counts: Array(data.options.length).fill(0),
        percentages: Array(data.options.length).fill(0),
        correct: 0,
        incorrect: 0,
      };
      io.emit("newQuestion", currentQuestion);
    });
    
    // (The rest of the socket events: start-poll, submitAnswer, endPoll, disconnect...)
    socket.on("start-poll", () => {
        if (!socket.isTeacher || !currentQuestion || currentQuestion.startedAt) return;
        currentQuestion.startedAt = Date.now();
        io.emit("newQuestion", currentQuestion);
    });

    socket.on("submitAnswer", ({ selectedIndex }, callback) => {
        if (!currentQuestion || !currentQuestion.startedAt) { return callback({ ok: false, error: "The poll has not started yet." }); }
        if (selectedIndex === currentQuestion.correctAnswerIndex) { results.correct++; } else { results.incorrect++; }
        results.counts[selectedIndex]++;
        const total = results.counts.reduce((a, b) => a + b, 0);
        results.percentages = results.counts.map(c => Math.round((c / total) * 100));
        io.emit("pollResults", results);
        callback({ ok: true });
    });

    socket.on("endPoll", () => {
        if (!socket.isTeacher) return;
        const finalResults = { ...results };
        if (currentQuestion) {
            finalResults.options = currentQuestion.options;
            finalResults.correctAnswerIndex = currentQuestion.correctAnswerIndex;
        }
        currentQuestion = null;
        results = null;
        io.emit("pollEnded", { results: finalResults });
    });
    
    socket.on("disconnect", () => {
        const idx = students.findIndex(s => s.id === socket.id);
        if (idx !== -1) {
            students.splice(idx, 1);
            io.emit("studentList", students.map(s => s.name));
        }
    });
  });
}

module.exports = pollSocket;
