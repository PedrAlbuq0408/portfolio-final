const contatos = [
  {
    icone: '✉️',
    titulo: 'E-mail',
    texto: 'a193516@ceuma.com.br',
    link: 'mailto:a193516@ceuma.com.br',
    acao: 'Enviar e-mail',
  },
  {
    icone: '💻',
    titulo: 'GitHub',
    texto: 'PedrAlbuq0408',
    link: 'https://github.com/PedrAlbuq0408',
    acao: 'Ver perfil',
  },
]

function Contact() {
  return (
    <section className="max-w-3xl mx-auto py-8 md:py-16">
      <h1 className="text-4xl font-bold">Contato</h1>
      <p className="mt-4 text-gray-600 dark:text-gray-400">
        Vamos conversar? Estou em busca da minha primeira oportunidade de estágio.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {contatos.map((contato) => (
          <a
            key={contato.titulo}
            href={contato.link}
            target={contato.link.startsWith('https') ? '_blank' : undefined}
            rel="noreferrer"
            className="min-w-0 break-words border border-gray-300 dark:border-neutral-800 dark:bg-neutral-900 rounded-xl p-8 transition hover:-translate-y-1 hover:border-green-600 hover:shadow-lg hover:shadow-green-700/30"
          >
            <span className="text-4xl" aria-hidden="true">{contato.icone}</span>
            <h2 className="mt-4 text-xl font-bold">{contato.titulo}</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{contato.texto}</p>
            <span className="inline-block mt-6 font-bold text-green-600">{contato.acao} →</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Contact