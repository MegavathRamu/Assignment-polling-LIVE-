// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();

// const studentRoutes = require("./Routes/studentRoutes");
// const pollSocket = require("./sockets/pollsocket");
// // In your main server file (e.g., index.js or server.js)

// const express = require("express");
// // ... other requires

// const studentRoutes = require("./Routes/studentRoutes");
// const teacherRoutes = require("./Routes/teacherRoutes"); // <-- 1. ADD THIS LINE

// // ... other app.use() calls

// // Routes
// app.use("/api/student", studentRoutes);
// app.use("/api/teacher", teacherRoutes); // <-- 2. ADD THIS LINE

// const app = express();
// const server = http.createServer(app);
// const io = new Server(server, { cors: { origin: "*" } });

// app.use(cors());
// app.use(express.json());

// // Log every incoming request
// app.use((req, res, next) => {
//   console.log(`➡ Incoming request: ${req.method} ${req.url}`);
//   next();
// });

// // Routes
// app.use("/api/student", studentRoutes);

// // Socket
// pollSocket(io);

// // Start server
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();

// // --- Import Routes and Sockets ---
// const studentRoutes = require("./Routes/studentRoutes");
// const teacherRoutes = require("./Routes/teacherRoutes");
// const pollSocket = require("./sockets/pollsocket");

// // --- Basic Setup ---
// const app = express();
// const server = http.createServer(app);
// const io = new Server(server, { cors: { origin: "*" } });
// const express = require("express");
// const http = require("http");
// //... other requires

// const studentRoutes = require("./Routes/studentRoutes");
// const teacherRoutes = require("./Routes/teacherRoutes"); // <-- 1. IMPORT the teacher routes
// const pollSocket = require("./sockets/pollsocket");


// //... other app setup

// // API Routes
// app.use("/api/student", studentRoutes);
// app.use("/api/teacher", teacherRoutes); // <-- 2. USE the teacher routes

// // Socket.IO Connection
// pollSocket(io);

// //... start server

// // --- Middleware ---
// app.use(cors());
// app.use(express.json()); // Essential for parsing API request bodies

// // Simple logger to see incoming requests
// app.use((req, res, next) => {
//   console.log(`Incoming HTTP Request: ${req.method} ${req.url}`);
//   next();
// });

// // --- API Routes ---
// app.use("/api/student", studentRoutes);
// app.use("/api/teacher", teacherRoutes);

// // --- Socket.IO Connection ---
// pollSocket(io);

// // --- Start Server ---
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));

// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();

// // --- Import ALL your routes and sockets ---
// const studentRoutes = require("./Routes/studentRoutes");
// const teacherRoutes = require("./Routes/teacherRoutes"); // <-- 1. IMPORT THE TEACHER ROUTES
// const pollSocket = require("./sockets/pollsocket");

// // --- Basic Server Setup ---
// const app = express();
// const server = http.createServer(app);
// const io = new Server(server, { cors: { origin: "*" } });

// // --- Middleware ---
// app.use(cors());
// app.use(express.json());

// // --- API Routes ---
// // The order here doesn't matter, but both must be present.
// app.use("/api/student/poll", studentRoutes);
// app.use("/api/teacher/poll", teacherRoutes); // <-- 2. USE THE TEACHER ROUTES

// // --- Socket.IO Connection ---
// pollSocket(io);

// // --- Start Server ---
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));



// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();

// const studentRoutes = require("./Routes/studentRoutes");
// const pollSocket = require("./sockets/pollsocket");
// // In your main server file (e.g., index.js or server.js)

// const express = require("express");
// // ... other requires

// const studentRoutes = require("./Routes/studentRoutes");
// const teacherRoutes = require("./Routes/teacherRoutes"); // <-- 1. ADD THIS LINE

// // ... other app.use() calls

// // Routes
// app.use("/api/student", studentRoutes);
// app.use("/api/teacher", teacherRoutes); // <-- 2. ADD THIS LINE

// const app = express();
// const server = http.createServer(app);
// const io = new Server(server, { cors: { origin: "*" } });

// app.use(cors());
// app.use(express.json());

// // Log every incoming request
// app.use((req, res, next) => {
//   console.log(➡ Incoming request: ${req.method} ${req.url});
//   next();
// });

// // Routes
// app.use("/api/student", studentRoutes);

// // Socket
// pollSocket(io);

// // Start server
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => console.log(✅ Server running on http://localhost:${PORT}));
// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();

// // --- Import Routes and Sockets ---
// const studentRoutes = require("./Routes/studentRoutes");
// const teacherRoutes = require("./Routes/teacherRoutes");
// const pollSocket = require("./sockets/pollsocket");

// // --- Basic Setup ---
// const app = express();
// const server = http.createServer(app);
// const io = new Server(server, { cors: { origin: "*" } });
// const express = require("express");
// const http = require("http");
// //... other requires

// const studentRoutes = require("./Routes/studentRoutes");
// const teacherRoutes = require("./Routes/teacherRoutes"); // <-- 1. IMPORT the teacher routes
// const pollSocket = require("./sockets/pollsocket");


// //... other app setup

// // API Routes
// app.use("/api/student", studentRoutes);
// app.use("/api/teacher", teacherRoutes); // <-- 2. USE the teacher routes

// // Socket.IO Connection
// pollSocket(io);

// //... start server

// // --- Middleware ---
// app.use(cors());
// app.use(express.json()); // Essential for parsing API request bodies

// // Simple logger to see incoming requests
// app.use((req, res, next) => {
//   console.log(Incoming HTTP Request: ${req.method} ${req.url});
//   next();
// });

// // --- API Routes ---
// app.use("/api/student", studentRoutes);
// app.use("/api/teacher", teacherRoutes);

// // --- Socket.IO Connection ---
// pollSocket(io);

// // --- Start Server ---
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => console.log(✅ Server running on http://localhost:${PORT}));

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

// --- Import ALL your routes and sockets ---
const studentRoutes = require("./Routes/studentRoutes");
const teacherRoutes = require("./Routes/teacherRoutes"); // <-- 1. IMPORT THE TEACHER ROUTES
const pollSocket = require("./sockets/pollsocket");

// --- Basic Server Setup ---
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- API Routes ---
// The order here doesn't matter, but both must be present.
app.use("/api/student", studentRoutes);
app.use("/api/teacher", teacherRoutes); 

// --- Socket.IO Connection ---
pollSocket(io);

// --- Start Server ---
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => 
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);

// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => console.log( Server running on http://localhost:${PORT}));
