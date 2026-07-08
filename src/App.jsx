import { useState } from 'react';
import { Routes, Route } from "react-router";
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import profPic from './assets/main-tower-stairs-4.PNG';
import instaIcon from './assets/insta-icon-2.png';
import linkedinIcon from './assets/linkedin-icon.png';
import ytIcon from './assets/youtube-icon.png';
import './App.css';
import Navbar from './components/Navbar';
import Experience from './components/Experience';
import Notes from './components/Notes';
import Home from './components/Home';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-shell">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/notes" element={<Notes />} />
      </Routes>
    </div>
  );
}

export default App;
