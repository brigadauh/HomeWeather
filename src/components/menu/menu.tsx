import './Menu.css'

interface MenuProps {
  isOpen: boolean
  onToggle: () => void
  isDark: boolean
  onThemeChange: (dark: boolean) => void
}

function Menu({ isOpen, onToggle, isDark, onThemeChange }: MenuProps) {
  return (
    <header>
      <button className="hamburger" onClick={onToggle}>
        ☰
      </button>
      {isOpen && (
        <div className="menu">
          <div className="menu-title">Color Schema</div>
          <div className="theme-options">
            <label className="menu-label">
              <input
                type="radio"
                name="theme"
                checked={!isDark}
                onChange={() => onThemeChange(false)}
              />
              Light
            </label>
            <label className="menu-label">
              <input
                type="radio"
                name="theme"
                checked={isDark}
                onChange={() => onThemeChange(true)}
              />
              Dark
            </label>
          </div>
        </div>
      )}
    </header>
  )
}

export default Menu