import { useContext } from 'react'
import { NavLink } from 'react-router'
import { ThemeContext } from '../contexts/theme'
function Header() {
  const { tema, alternarTema } = useContext(ThemeContext)

  return (
    <header className="bg-blue-600 text-white p-4">
      <nav className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
        <NavLink to="/">Início</NavLink>
        <NavLink to="/sobre">Sobre</NavLink>
        <NavLink to="/projetos">Projetos</NavLink>
        <button onClick={alternarTema} className="border rounded px-3 py-1 cursor-pointer">
          {tema === 'claro' ? '🌙 Escuro' : '☀️ Claro'}
        </button>
      </nav>
    </header>
  )
}

export default Header