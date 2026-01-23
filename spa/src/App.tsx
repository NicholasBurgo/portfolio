import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './routes/Home'
import ProjectsPage from './components/ProjectsPage'
import ParticleBackground from './components/ParticleBackground'
import MouseFollower from './components/MouseFollower'
import Navbar from './components/Navbar'

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ParticleBackground />
      <MouseFollower />
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>
    </>
  )
}

export default App

