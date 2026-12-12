import { Link } from 'react-router'
import foto from '../assets/foto.jpg'

const tecnologias = ['HTML/CSS', 'JavaScript', 'Python']

function Home() {
  return (
    <section className="max-w-5xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 py-8 md:py-16">
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold leading-tight">
          PEDRO LUCAS DE ALBUQUERQUE SILVA
        </h1>

        <p className="mt-6 leading-relaxed text-gray-600 dark:text-gray-400">
          Olá! Sou estudante de Engenharia da Computação, atualmente focado em
          construir uma base sólida em desenvolvimento de software. Tenho estudado
          tecnologias como: HTML/CSS, JavaScript e Python, e aplicando esse
          conhecimento na criação de projetos práticos. Busco minha primeira
          oportunidade de estágio para aprender na prática, colaborar com uma
          equipe e evoluir como desenvolvedor.
        </p>

        <Link
          to="/projetos"
          className="inline-block mt-8 bg-green-700 hover:bg-green-600 text-white font-bold px-8 py-3 rounded shadow-lg shadow-green-700/40"
        >
          Ver meus projetos →
        </Link>

        <ul className="mt-10 flex flex-wrap justify-center md:justify-start gap-3">
          {tecnologias.map((tecnologia) => (
            <li key={tecnologia} className="border border-gray-300 dark:border-neutral-800 rounded px-4 py-2 text-sm">
              {tecnologia}
            </li>
          ))}
        </ul>
      </div>

      <img
        src={foto}
        alt="Foto de Pedro Lucas"
        className="w-56 h-56 md:w-80 md:h-80 shrink-0 rounded-full object-cover"
      />
    </section>
  )
}

export default Home