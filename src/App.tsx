import { useState, useEffect } from 'react'
import './App.css'
import Menu from './components/menu/menu'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark')

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
    }
  }, [isDark])

  const handleThemeChange = (dark: boolean) => {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
    setIsDark(dark)
  }

  return (
    <div className={`app ${isDark ? 'dark' : ''}`}>
      <Menu isOpen={isMenuOpen} onToggle={toggleMenu} isDark={isDark} onThemeChange={handleThemeChange} />
      {/* Main content will be added here later */}
    </div>
  );
}

export default App
