import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Cursor from './components/Cursor.jsx'
import Home from './pages/Home.jsx'
import Story from './pages/Story.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import WritingPage from './pages/WritingPage.jsx'
import MoreWork from './pages/MoreWork.jsx'
import Skills from './pages/Skills.jsx'
import NotFound from './pages/NotFound.jsx'

// "Story" pages use the dark (night) theme; everything else is "Work" (day).
function isStoryPath(path) {
  return path.startsWith('/story') || path.startsWith('/writing')
}

export default function App() {
  const { pathname, hash } = useLocation()
  const mode = isStoryPath(pathname) ? 'story' : 'work'

  // Put the theme on <html> so the whole page, including the background, switches.
  useEffect(() => {
    document.documentElement.dataset.mode = mode
  }, [mode])

  // New page: start at the top, unless the link points at a section (#about).
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <>
      <Header mode={mode} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="/writing/:slug" element={<WritingPage />} />
          <Route path="/more" element={<MoreWork />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Cursor />
    </>
  )
}
