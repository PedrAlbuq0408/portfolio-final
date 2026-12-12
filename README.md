# Portfólio de Pedro Lucas

Portfólio pessoal desenvolvido em React para me apresentar, mostrar meus projetos do GitHub e disponibilizar meus contatos.

**Acesse o site:** https://portfolio-final-xi-three.vercel.app

## Funcionalidades

- Página inicial com apresentação e foto
- Lista de repositórios carregada pela API pública do GitHub
- Página de contato com links para e-mail e GitHub
- Tema escuro e claro, com a escolha salva no navegador
- Layout responsivo para computador e celular

## Prints de tela

### Desktop

![Página inicial no computador](prints/desktop-inicio.jpg)

![Página de projetos no computador](prints/desktop-projetos.jpg)

![Página de contato no computador](prints/desktop-contato.jpg)

### Mobile

<img src="prints/celular-inicio.jpg" alt="Página inicial no celular" width="260"> <img src="prints/celular-projetos.jpg" alt="Página de projetos no celular" width="260"> <img src="prints/celular-contato.jpg" alt="Página de contato no celular" width="260">

## Tecnologias utilizadas

- React
- Vite
- Tailwind CSS
- React Router
- API REST do GitHub
- ESLint
- Vercel

## Como rodar localmente

É necessário ter o [Node.js](https://nodejs.org) (versão 20.19 ou superior, ou 22.12 ou superior) e o Git instalados.

```bash
git clone https://github.com/PedrAlbuq0408/portfolio-final.git
cd portfolio-final/portfolio
npm install
npm run dev
```

Depois, abra o endereço que aparecer no terminal (geralmente http://localhost:5173).

Para verificar o projeto e gerar a versão de produção:

```bash
npm run lint
npm run build
```

## Estrutura de pastas

Dentro de `portfolio/src`:

- `components`: peças reutilizáveis
- `pages`: telas do site
- `services`: busca de dados na API
- `contexts`: tema do site
- `hooks`: lógica reutilizável

## Deploy

O site está publicado na Vercel e é atualizado a cada `push` na branch `main`. O arquivo `portfolio/vercel.json` redireciona todas as rotas para o `index.html` (SPA Fallback), para que links diretos como `/projetos` não resultem em erro 404.

## Reflexão

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Um projeto publicado mostra que eu consigo levar uma ideia até o fim, e não apenas escrever o código: qualquer pessoa pode abrir o link e testar. A documentação mostra que sei explicar o que fiz e que me preocupo com quem vai usar ou continuar o projeto. Para quem busca o primeiro estágio, como eu, isso é uma forma concreta de demonstrar o que já aprendi.

O README costuma ser o primeiro contato porque aparece logo na página do repositório. Antes de olhar o código, o recrutador consegue entender em poucos minutos o que é o projeto, quais tecnologias foram usadas e como ver o resultado. Um README claro convida a pessoa a continuar explorando.

## Autor

**Pedro Lucas de Albuquerque Silva**, estudante de Engenharia da Computação.

- GitHub: [PedrAlbuq0408](https://github.com/PedrAlbuq0408)
- E-mail: a193516@ceuma.com.br
