

import React from 'react';
import { useNavigate } from 'react-router-dom';

import './Home.css'; // ✅ CSS file in same folder


export default function Home() {
  const nav = useNavigate();

  return (
    <div className="home-container">
      <h1 className="home-title">Live Polling System</h1>
      <div className="home-buttons">
        <button className="home-button teacher" onClick={() => nav('/teacher')}>I am Teacher</button>
        <button className="home-button student" onClick={() => nav('/student')}>I am Student</button>
      </div>
      <p className="home-instruction">Engage your class instantly with live polls and quizzes.</p>
    </div>
  );
}
