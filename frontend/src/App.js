// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';

// import Teacher from './pages/Teacher'; // Correct - no curly braces
// import Student from './pages/Student'; // Correct - no curly braces
// export default function App() {
//   return (
//     <BrowserRouter>
    
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/teacher" element={<Teacher />} />
//         <Route path="/student" element={<Student />} />
//       </Routes>
//     </BrowserRouter>
   
//   );
// }
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Teacher from './pages/Teacher';
import Student from './pages/Student';
import Home from './pages/Home'; // ✅ import Home component

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />        {/* ✅ render Home.jsx */}
        <Route path="/teacher" element={<Teacher />} />
        <Route path="/student" element={<Student />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


// import React from 'react';
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// import Teacher from './pages/Teacher';
// import Student from './pages/Student';

// import './App.css'; // Optional: for basic styling

// function HomePage() {
//   return (
//     <div className="homepage">
//       <h1>Live Polling System</h1>
//       <nav>
//         <Link to="/teacher" className="nav-link">Go to Teacher Panel</Link>
//         <Link to="/student" className="nav-link">Go to Student Panel</Link>
//       </nav>
//     </div>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/teacher" element={<Teacher />} />
//         <Route path="/student" element={<Student />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;