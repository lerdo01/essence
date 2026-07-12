const { ActionRowBuilder, StringSelectMenuBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const Embed = require('../../../utils/embedBuilder');

// ─────────────────────────────────────────────────────────
// Estrutura de dados: Categorias → Subcategorias → Cursos
// Para adicionar cursos, preencha o array 'courses' de cada
// subcategoria com objetos { name, url, type }
// type: 'video' | 'site' | 'curso' | 'livro' | 'artigo'
// ─────────────────────────────────────────────────────────

const courseData = {
  principios_basicos: {
    label: 'Princípios Básicos',
    emoji: '📖',
    subcategories: [
      { label: 'Lógica de Programação', value: 'logica', description: 'Pensamento lógico e resolução de problemas', courses: [
        { name: 'Curso de Algoritmos e Lógica de Programação (Curso em Vídeo, Gustavo Guanabara)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dmSj0MHol_aoNYCSGFqvfXV', type: 'video' },
        { name: 'Curso Lógica de Programação 2026 — Aprenda em 3 Horas (Dev Aprender)', url: 'https://www.youtube.com/watch?v=epf-WQdVis0', type: 'video' },
      ] },
      { label: 'Algoritmos', value: 'algoritmos', description: 'Estruturas algorítmicas e complexidade', courses: [
        { name: 'Curso Completo de Algoritmos e Lógica de Programação (Prof. Isidro)', url: 'https://www.youtube.com/playlist?list=PLDGVA9ED6OwZ0fskkG0PQLt2pen6yG3De', type: 'video' },
      ] },
      { label: 'Programação Orientada a Objetos', value: 'poo', description: 'Classes, herança, polimorfismo e encapsulamento', courses: [
        { name: 'Curso de POO Java (Curso em Vídeo, Gustavo Guanabara)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dkqe2aR0tQK74m8SFe-aGsY', type: 'video' },
        { name: 'Programação Orientada a Objeto Usando Java (Cursa)', url: 'https://cursa.app/pt/curso-gratuito/programacao-orientada-a-objeto-usando-java-bdhe', type: 'curso' },
      ] },
      { label: 'Estruturas de Dados', value: 'estruturas_de_dados', description: 'Listas, árvores, grafos, hash e filas', courses: [
        { name: 'Estruturas de Dados e Algoritmos (YouTube Playlist)', url: 'https://www.youtube.com/playlist?list=PLucm8g_ezqNpHdoSlPrLMB1Ga8dBrNRsz', type: 'video' },
        { name: 'Estruturas de Dados — Curso Completo (Prof. Isidro)', url: 'https://www.professorisidro.com.br/curso/estruturas-de-dados', type: 'curso' },
      ] },
      { label: 'Paradigmas de Programação', value: 'paradigmas', description: 'Imperativo, funcional, declarativo e reativo', courses: [
        { name: 'Paradigmas de Programação (Curso em Vídeo)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dkaRvGmNRGl9dPNhv2jKlRnJ', type: 'video' },
      ] },
    ],
  },
  linguagens: {
    label: 'Linguagens de Programação',
    emoji: '💻',
    subcategories: [
      { label: 'JavaScript', value: 'javascript', description: 'ES6+, Node.js e ecosistema npm', courses: [
        { name: 'Curso Completo de JavaScript (YouTube Playlist)', url: 'https://www.youtube.com/playlist?list=PL2Fdisxwzt_dpxlW0pWrVqBc04GUQfXm3', type: 'video' },
        { name: 'Curso Completo de JavaScript (nilsong87, grátis)', url: 'https://nilsong87.github.io/JSCourse/', type: 'site' },
      ] },
      { label: 'TypeScript', value: 'typescript', description: 'Tipagem estática para JavaScript', courses: [
        { name: 'Curso TypeScript 2025 (YouTube Playlist)', url: 'https://www.youtube.com/playlist?list=PLHkJf0IPQWxvCdoqfptENVUnLNra-lLmw', type: 'video' },
        { name: 'Curso Gratuito de TypeScript 2025 (DEV Community)', url: 'https://dev.to/portugues/curso-gratuito-de-typescript-2025-5b3c', type: 'artigo' },
      ] },
      { label: 'Python', value: 'python', description: 'Scripting, automação, web e dados', courses: [
        { name: 'Curso Completo de Python 2026 — Iniciantes (Hashtag Treinamentos)', url: 'https://www.youtube.com/watch?v=WexDtLkN77k', type: 'video' },
        { name: 'Curso Python 3 — Mundo 1: Fundamentos (Curso em Vídeo)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dKWebkz1j5JH9aZGkJzuUGc', type: 'video' },
      ] },
      { label: 'C#', value: 'csharp', description: 'Desenvolvimento .NET, Unity e desktop', courses: [
        { name: 'Curso de C# Completo Grátis (YouTube)', url: 'https://www.youtube.com/playlist?list=PL-URgbx4iQF5X_dubOo3esZG48EOXcOmn', type: 'video' },
        { name: 'Curso de C# e .NET 8 — Guia Completo (YouTube)', url: 'https://www.youtube.com/playlist?list=PLEI5qdfLBErZuMSareAo-TLTFYU9hGDsR', type: 'video' },
      ] },
      { label: 'Java', value: 'java', description: 'Enterprise, Android e microsserviços', courses: [
        { name: 'Curso de Java para Iniciantes (Curso em Vídeo)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dkI2ZdjTwZA4mPMxWTfNSpR', type: 'video' },
        { name: 'Java Tutorial for Complete Beginners (Duckademy)', url: 'https://www.youtube.com/watch?v=JPOzWljLYuU', type: 'video' },
      ] },
      { label: 'C / C++', value: 'cpp', description: 'Sistemas em baixo nível, jogos e embarcados', courses: [
        { name: 'Curso Aprender C/C++ do Zero ao Avançado (YouTube)', url: 'https://www.youtube.com/playlist?list=PLswCft9xAHt8xv8bMtB1FF9PGhcdfBzlC', type: 'video' },
        { name: 'C++ Tutorial for Complete Beginners (Udemy Grátis)', url: 'https://www.udemy.com/course/curso-algoritmos-logica-de-programacao/', type: 'curso' },
      ] },
      { label: 'Go', value: 'go', description: 'Concorrência, performance e backend', courses: [
        { name: 'Golang Tutorial for Beginners — Full Go Course (TechWorld with Nana)', url: 'https://www.youtube.com/watch?v=yyUHQIec83I', type: 'video' },
        { name: 'Learn Go Programming by Building 11 Projects (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=jFfo23yIWac', type: 'video' },
      ] },
      { label: 'Rust', value: 'rust', description: 'Segurança de memória e performance', courses: [
        { name: 'Curso de Rust do Zero — Completo e Prático 2025 (YouTube)', url: 'https://www.youtube.com/playlist?list=PL5_WhrqTYdknQk5oVabIuLuJFE0RFZ55B', type: 'video' },
        { name: 'Rust 101 Crash Course — 6 Horas + 19 Exercícios (Zero to Mastery)', url: 'https://www.youtube.com/watch?v=lzKeecy4OmQ', type: 'video' },
      ] },
    ],
  },
  frameworks: {
    label: 'Frameworks e Bibliotecas',
    emoji: '⚙️',
    subcategories: [
      { label: 'React', value: 'react', description: 'Biblioteca para interfaces Component-based', courses: [
        { name: 'Curso Base de React — Do Zero à Prática com TypeScript (YouTube)', url: 'https://www.youtube.com/playlist?list=PL29TaWXah3iYzP5FGywXezXm4ZvBibGSk', type: 'video' },
        { name: 'React Tutorial Full Course — Beginner to Pro (SuperSimpleDev)', url: 'https://www.youtube.com/watch?v=TtPXvEcE11E', type: 'video' },
      ] },
      { label: 'Next.js', value: 'nextjs', description: 'Framework React fullstack com SSR/SSG', courses: [
        { name: 'Aprenda Next.js — Curso Oficial Gratuito (Vercel)', url: 'https://nextjs.org/learn', type: 'curso' },
        { name: 'Next.js 15 Crash Course — Build & Deploy (JavaScript Mastery)', url: 'https://www.youtube.com/watch?v=Zq5fmkH0T78', type: 'video' },
      ] },
      { label: 'Vue.js', value: 'vuejs', description: 'Framework progressivo para frontend', courses: [
        { name: 'Curso Gratuito Vue.js 3 — 35 Aulas (Tiago Matos)', url: 'https://www.youtube.com/playlist?list=PLcoYAcR89n-qTYqfWTGxXMnAvCqY3JF8w', type: 'video' },
        { name: 'Master Class Vue 3 2025 — Vite, Tailwind e DaisyUI 5 (YouTube)', url: 'https://www.youtube.com/watch?v=cnBUkbTcMak', type: 'video' },
      ] },
      { label: 'NestJS', value: 'nestjs', description: 'Framework Node.js para APIs robustas', courses: [
        { name: 'NestJS Full Course for Beginners 2026 (JavaScript Mastery)', url: 'https://www.youtube.com/watch?v=Q6NpiIp-6WM', type: 'video' },
        { name: 'Comprehensive NestJS Course — Beginner to Expert (YouTube)', url: 'https://www.youtube.com/playlist?list=PL1BztTYDF-QPfrzXwoC_6OSLs818uAqN2', type: 'video' },
      ] },
      { label: 'Laravel', value: 'laravel', description: 'Framework PHP elegante e expressivo', courses: [
        { name: 'Curso Completo de Laravel 12 — Do Zero ao Projeto Real (YouTube)', url: 'https://www.youtube.com/playlist?list=PLD7Cv06_bpM8zzn66ln1oyx89jZSRFIFL', type: 'video' },
        { name: 'Laravel for Beginners — Learn Laravel 11 Basics in 1 Hour (Dave Hollingworth)', url: 'https://www.youtube.com/watch?v=Yi1NfLkflyU', type: 'video' },
      ] },
      { label: 'Spring Boot', value: 'spring', description: 'Framework Java para microsserviços', courses: [
        { name: 'Spring Boot Tutorial for Beginners 2025 (Programming with Mosh)', url: 'https://www.youtube.com/watch?v=gJrjgg1KVL4', type: 'video' },
        { name: 'The ULTIMATE Guide to Spring Boot — Beginners (Devtiro)', url: 'https://www.youtube.com/watch?v=Nv2DERaMx-4', type: 'video' },
      ] },
      { label: 'Express / Fastify', value: 'express', description: 'Web frameworks minimalistas para Node.js', courses: [
        { name: 'Node.js and Express.js Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=Oe421EPjeBE', type: 'video' },
        { name: 'Curso de Node.js com Express (Curso em Vídeo)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dK9S2Vlh2VfGBqBjMipYfUc', type: 'video' },
      ] },
    ],
  },
  banco_de_dados: {
    label: 'Bancos de Dados',
    emoji: '🗄️',
    subcategories: [
      { label: 'SQL Fundamental', value: 'sql', description: 'Consultas, joins, indexes e normalização', courses: [
        { name: 'Curso de SQL Completo — MySQL do Zero ao Avançado (Hashtag Treinamentos)', url: 'https://www.youtube.com/watch?v=XkOw99pVn0I', type: 'video' },
        { name: 'SQL Tutorial — Full Database Course for Beginners (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', type: 'video' },
      ] },
      { label: 'PostgreSQL', value: 'postgresql', description: 'Banco relacional avançado e extensões', courses: [
        { name: 'PostgreSQL Tutorial for Beginners (Amigoscode)', url: 'https://www.youtube.com/watch?v=qw--Vwlpxuo', type: 'video' },
        { name: 'PostgreSQL — Aprenda do Zero ao Avançado (YouTube)', url: 'https://www.youtube.com/watch?v=68Nz2G0zYQo', type: 'video' },
      ] },
      { label: 'MySQL', value: 'mysql', description: 'Banco relacional popular e confiável', courses: [
        { name: 'Curso de MySQL (Curso em Vídeo, Gustavo Guanabara)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dkWeRNJOfHfhRn45pSfNjQ_', type: 'video' },
        { name: 'MySQL Crash Course 2025 — Aprenda MySQL (YouTube)', url: 'https://www.youtube.com/watch?v=9yl1zfmq31Y', type: 'video' },
      ] },
      { label: 'MongoDB', value: 'mongodb', description: 'Banco NoSQL orientado a documentos', courses: [
        { name: 'Curso de MongoDB (Curso em Vídeo, Gustavo Guanabara)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dn5Y6E2BmClK7xVfK3H2cKjV', type: 'video' },
        { name: 'MongoDB Crash Course — 2025 Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=-56x56UppqQ', type: 'video' },
      ] },
      { label: 'Redis', value: 'redis', description: 'Cache, filas e dados em memória', courses: [
        { name: 'Curso Redis 2025 — Cache, Filas e Pub/Sub (YouTube)', url: 'https://www.youtube.com/playlist?list=PLpRMxiOuX3g-qQ_6U0qNz6LHk0Z4iW-3y', type: 'video' },
        { name: 'Redis Crash Course — 2025 (Bret Fisher)', url: 'https://www.youtube.com/watch?v=jE1a1yISqoA', type: 'video' },
      ] },
      { label: 'Prisma / ORM', value: 'orm', description: 'Mapeamento objeto-relacional moderno', courses: [
        { name: 'Prisma ORM Tutorial — Full Course for Beginners (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=L1EScDeAB8Y', type: 'video' },
        { name: 'Prisma: Node.js & TypeScript ORM (Documentação Oficial)', url: 'https://www.prisma.io/docs/getting-started', type: 'site' },
      ] },
    ],
  },
  desenvolvimento_web: {
    label: 'Desenvolvimento Web',
    emoji: '🌐',
    subcategories: [
      { label: 'HTML e CSS', value: 'html_css', description: 'Estrutura semântica e estilização moderna', courses: [
        { name: 'Curso Completo de HTML5 e CSS3 — 14 Horas (Curso em Vídeo)', url: 'https://www.youtube.com/watch?v=ew8oO7aOwSw', type: 'video' },
        { name: 'HTML & CSS Crash Course — Learn Web Development (YouTube)', url: 'https://www.youtube.com/watch?v=UB1O30fR-EE', type: 'video' },
      ] },
      { label: 'Frontend', value: 'frontend', description: 'UI/UX, componentes e responsividade', courses: [
        { name: 'Curso de CSS Grid — Layout Moderno (Curso em Vídeo)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dk_2r2V34GfE9RlP3mM8t7P', type: 'video' },
        { name: 'Tailwind CSS Full Course for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=dFgzA5Ummco', type: 'video' },
      ] },
      { label: 'Backend', value: 'backend', description: 'Servidores, lógica de negócio e APIs', courses: [
        { name: 'Curso de Node.js com Express — Do Zero ao API (Curso em Vídeo)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dK9S2Vlh2VfGBqBjMipYfUc', type: 'video' },
        { name: 'Node.js and Express.js Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=Oe421EPjeBE', type: 'video' },
      ] },
      { label: 'APIs REST e GraphQL', value: 'apis', description: 'Design, consumo e documentação de APIs', courses: [
        { name: 'REST API Design — Best Practices (ByteByteGo)', url: 'https://www.youtube.com/watch?v=-mN3VyJuCjM', type: 'video' },
        { name: 'GraphQL Tutorial for Beginners — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=eIQh02xuVw4', type: 'video' },
      ] },
      { label: 'SEO e Performance', value: 'seo', description: 'Otimização para buscadores e velocidade', courses: [
        { name: 'Curso Completo de SEO — 2025 (YouTube)', url: 'https://www.youtube.com/watch?v=k2m7K7Vqzfg', type: 'video' },
        { name: 'Web Performance Optimization — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=Z1RJmh_OqeA', type: 'video' },
      ] },
      { label: 'Autenticação e Segurança Web', value: 'auth_web', description: 'JWT, OAuth, sessões e boas práticas', courses: [
        { name: 'JWT Authentication Tutorial — Node.js (Web Dev Simplified)', url: 'https://www.youtube.com/watch?v=mtyAUy-NzS8', type: 'video' },
        { name: 'OAuth 2.0 and OpenID Connect (YouTube)', url: 'https://www.youtube.com/watch?v=996OhYkZLls', type: 'video' },
      ] },
    ],
  },
  mobile: {
    label: 'Desenvolvimento Mobile',
    emoji: '📱',
    subcategories: [
      { label: 'Flutter', value: 'flutter', description: 'Framework cross-platform com Dart', courses: [
        { name: 'Curso Completo de Flutter e Dart — 12 Horas (YouTube)', url: 'https://www.youtube.com/watch?v=ZKBCzBhOO6o', type: 'video' },
        { name: 'Flutter Crash Course for Beginners 2025 (YouTube)', url: 'https://www.youtube.com/watch?v=DqMmSVTuaqc', type: 'video' },
      ] },
      { label: 'React Native', value: 'react_native', description: 'Mobile cross-platform com React', courses: [
        { name: 'React Native Course for Beginners — Full Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=fq0XQ1d0h0g', type: 'video' },
        { name: 'React Native Crash Course — Build 3 Projects (YouTube)', url: 'https://www.youtube.com/watch?v=U2MhBFiLE6g', type: 'video' },
      ] },
      { label: 'Android (Kotlin)', value: 'android', description: 'Desenvolvimento nativo Android', courses: [
        { name: 'Curso Kotlin e Android para Iniciantes 2025 (YouTube)', url: 'https://www.youtube.com/watch?v=1dUH8803Iqc', type: 'video' },
        { name: 'Android Development for Beginners — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=f2gSP6GhN6U', type: 'video' },
      ] },
      { label: 'iOS (Swift)', value: 'ios', description: 'Desenvolvimento nativo Apple', courses: [
        { name: 'SwiftUI Tutorial for Beginners — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=8M1Oq7T2iNo', type: 'video' },
        { name: 'iOS & Swift Course — Build 10 Apps (YouTube)', url: 'https://www.youtube.com/watch?v=fa8k2UefjBc', type: 'video' },
      ] },
    ],
  },
  desktop: {
    label: 'Desenvolvimento Desktop',
    emoji: '🖥️',
    subcategories: [
      { label: 'Electron', value: 'electron', description: 'Apps desktop com web technologies', courses: [
        { name: 'Electron Tutorial for Beginners — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=cXBJx7v8dQY', type: 'video' },
      ] },
      { label: 'Tauri', value: 'tauri', description: 'Apps desktop leves com Rust e web', courses: [
        { name: 'Tauri 2.0 Crash Course — Build Desktop Apps (YouTube)', url: 'https://www.youtube.com/watch?v=Wjv6hBn7z0E', type: 'video' },
      ] },
      { label: '.NET (WPF/WinForms)', value: 'dotnet', description: 'Apps desktop com C# e .NET', courses: [
        { name: 'WPF Tutorial for Beginners — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=Uo2s08TtKbg', type: 'video' },
      ] },
      { label: 'Qt / C++', value: 'qt', description: 'Interface gráfica multiplataforma', courses: [
        { name: 'Qt C++ Tutorial for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=IunE0a1cKQ0', type: 'video' },
      ] },
    ],
  },
  games: {
    label: 'Desenvolvimento de Jogos',
    emoji: '🎮',
    subcategories: [
      { label: 'Unity', value: 'unity', description: 'Engine popular com C#', courses: [
        { name: 'Unity 6 Beginner Tutorial — Complete 2D/3D Game (YouTube)', url: 'https://www.youtube.com/watch?v=puX2rHzp9hI', type: 'video' },
        { name: 'Complete C# Unity Game Developer Course (YouTube)', url: 'https://www.youtube.com/watch?v=Qd00Y9b3bJA', type: 'video' },
      ] },
      { label: 'Unreal Engine', value: 'unreal', description: 'Engine AAA com Blueprints e C++', courses: [
        { name: 'Unreal Engine 5 Crash Course for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=H2g8y9qo0Hg', type: 'video' },
        { name: 'Unreal Engine 5 C++ Beginner Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=2iomHh29Fhs', type: 'video' },
      ] },
      { label: 'Godot', value: 'godot', description: 'Engine open source e leve', courses: [
        { name: 'Godot 4 Beginners — Complete Course (YouTube)', url: 'https://www.youtube.com/watch?v=R1OAV27MfeY', type: 'video' },
        { name: 'Godot 4 Tutorial — 2D Platformer Game (YouTube)', url: 'https://www.youtube.com/watch?v=nGfLZtRv53E', type: 'video' },
      ] },
      { label: 'Game Design', value: 'game_design', description: 'Mecânicas, narrativa e level design', courses: [
        { name: 'Game Design Fundamentals — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=nGM2xN0oVb0', type: 'video' },
      ] },
      { label: '3D Modeling (Blender)', value: 'blender', description: 'Modelagem e animação 3D', courses: [
        { name: 'Blender Tutorial for Beginners — Complete Course (YouTube)', url: 'https://www.youtube.com/watch?v=nIoXOplUvAw', type: 'video' },
        { name: 'Blender 4.0 Crash Course — 2025 (YouTube)', url: 'https://www.youtube.com/watch?v=PjKmDgT1K0Q', type: 'video' },
      ] },
    ],
  },
  cloud: {
    label: 'Cloud Computing',
    emoji: '☁️',
    subcategories: [
      { label: 'AWS', value: 'aws', description: 'Serviços cloud da Amazon', courses: [
        { name: 'AWS Cloud Practitioner Full Course 2025 (YouTube)', url: 'https://www.youtube.com/watch?v=SOTamWNgDKc', type: 'video' },
        { name: 'AWS Certified Solutions Architect — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=Ia-UEHH7O58', type: 'video' },
      ] },
      { label: 'Microsoft Azure', value: 'azure', description: 'Plataforma cloud da Microsoft', courses: [
        { name: 'Azure Fundamentals AZ-900 — Full Course 2025 (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=pmaPFIllU6c', type: 'video' },
        { name: 'Microsoft Azure Fundamentals — Tutorial Completo (YouTube)', url: 'https://www.youtube.com/watch?v=6BFPp3fB0pU', type: 'video' },
      ] },
      { label: 'Google Cloud Platform', value: 'gcp', description: 'Cloud do Google com BigQuery e Firebase', courses: [
        { name: 'Google Cloud Digital Leader Full Course 2025 (YouTube)', url: 'https://www.youtube.com/watch?v=meST7YfL4gI', type: 'video' },
        { name: 'Google Cloud for Beginners — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=rnPEB0rJVS0', type: 'video' },
      ] },
      { label: 'Vercel e Cloudflare', value: 'vercel_cloudflare', description: 'Deploy, edge functions e CDN', courses: [
        { name: 'Vercel — Deploy Next.js Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=Ajx7hU5dN0Q', type: 'video' },
        { name: 'Cloudflare Workers Tutorial for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=8q39xw6xk1k', type: 'video' },
      ] },
      { label: 'Serverless', value: 'serverless', description: 'Functions sob demanda sem servidor', courses: [
        { name: 'Serverless Computing Full Course — AWS Lambda (YouTube)', url: 'https://www.youtube.com/watch?v=49sCFA3Zt0A', type: 'video' },
      ] },
    ],
  },
  seguranca: {
    label: 'Segurança da Informação',
    emoji: '🔐',
    subcategories: [
      { label: 'Fundamentos de Segurança', value: 'fundamentos_seg', description: 'Conceitos, vetores de ataque e defesas', courses: [
        { name: 'Cybersecurity Full Course for Beginners (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=inWWhR5zEAo', type: 'video' },
        { name: 'Segurança da Informação — Curso Completo (YouTube)', url: 'https://www.youtube.com/watch?v=1BQ2qJd1m3U', type: 'video' },
      ] },
      { label: 'OWASP Top 10', value: 'owasp', description: 'Vulnerabilidades mais comuns em web apps', courses: [
        { name: 'OWASP Top 10 Web Application Security Risks (Site Oficial)', url: 'https://owasp.org/www-project-top-ten/', type: 'site' },
        { name: 'OWASP Top 10 Explained — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=Gc1J3G6nQns', type: 'video' },
      ] },
      { label: 'Pentest e Bug Bounty', value: 'pentest', description: 'Testes de penetração e caça-falhas', courses: [
        { name: 'Ethical Hacking Full Course — Beginners (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=fNzpcB7ODxQ', type: 'video' },
        { name: 'Bug Bounty Tutorial — Web Application Pentesting (YouTube)', url: 'https://www.youtube.com/watch?v=6MHZ3oMiOuw', type: 'video' },
      ] },
      { label: 'Criptografia', value: 'criptografia', description: 'Cifras, hashes, chaves e PKI', courses: [
        { name: 'Criptografia e Segurança — Conceitos Básicos (YouTube)', url: 'https://www.youtube.com/watch?v=S6S5K3dKvJc', type: 'video' },
      ] },
    ],
  },
  ia: {
    label: 'Inteligência Artificial',
    emoji: '🤖',
    subcategories: [
      { label: 'Machine Learning', value: 'ml', description: 'Algoritmos supervisionados e não supervisionados', courses: [
        { name: 'Machine Learning Full Course 2025 — 10 Horas (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=NWONeJKnqkc', type: 'video' },
        { name: 'Scikit-Learn Crash Course — ML com Python (YouTube)', url: 'https://www.youtube.com/watch?v=0B5eIE_1vpU', type: 'video' },
      ] },
      { label: 'Deep Learning', value: 'deep_learning', description: 'Redes neurais, CNNs e RNNs', courses: [
        { name: 'Deep Learning Full Course — 11 Horas (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=aircAruvnKk', type: 'video' },
        { name: 'Neural Networks: Zero to Hero — Andrej Karpathy', url: 'https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ', type: 'video' },
      ] },
      { label: 'IA Generativa', value: 'ia_generativa', description: 'Geração de texto, imagem e código', courses: [
        { name: 'Generative AI Full Course — ChatGPT & Beyond (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=eL7KJLh1h0E', type: 'video' },
        { name: 'Generative AI with Large Language Models (AWS + DeepLearning.AI)', url: 'https://www.coursera.org/learn/generative-ai-with-llms', type: 'curso' },
      ] },
      { label: 'LLMs e Prompt Engineering', value: 'llms', description: 'Modelos de linguagem e prompts eficazes', courses: [
        { name: 'ChatGPT Prompt Engineering for Developers (DeepLearning.AI)', url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/', type: 'curso' },
        { name: 'LangChain — Full Course for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=nTC1k0E1jO4', type: 'video' },
      ] },
      { label: 'Agentes de IA', value: 'agentes_ia', description: 'Automação com IA e ferramentas', courses: [
        { name: 'Building AI Agents with OpenAI — Full Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=YqfKxqMq0yQ', type: 'video' },
        { name: 'LangGraph — Build Multi-Agent Systems (DeepLearning.AI)', url: 'https://www.deeplearning.ai/short-courses/langgraph/', type: 'curso' },
      ] },
      { label: 'NLP (Processamento de Linguagem Natural)', value: 'nlp', description: 'Análise e geração de texto', courses: [
        { name: 'NLP Course for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=G5lmya6eKtc', type: 'video' },
        { name: 'Natural Language Processing — Hugging Face Course', url: 'https://huggingface.co/learn/nlp-course', type: 'curso' },
      ] },
    ],
  },
  ciencia_dados: {
    label: 'Ciência de Dados',
    emoji: '📊',
    subcategories: [
      { label: 'Python para Dados', value: 'python_dados', description: 'Pandas, NumPy e Jupyter Notebook', courses: [
        { name: 'Python Pandas & NumPy Crash Course (YouTube)', url: 'https://www.youtube.com/watch?v=rG5h8L0qV9E', type: 'video' },
        { name: 'Data Analysis with Python — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=r-uOLxNrNk8', type: 'video' },
      ] },
      { label: 'Estatística e Probabilidade', value: 'estatistica', description: 'Distribuições, testes e inferência', courses: [
        { name: 'Statistics Fundamentals — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=xxpc-3KNbTc', type: 'video' },
        { name: 'Estatística Básica para Data Science (YouTube)', url: 'https://www.youtube.com/watch?v=U6z9E0sC960', type: 'video' },
      ] },
      { label: 'Visualização de Dados', value: 'visualizacao', description: 'Matplotlib, Seaborn e Plotly', courses: [
        { name: 'Data Visualization with Python — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=cJG5sKmE_KE', type: 'video' },
        { name: 'Matplotlib Crash Course for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=OZOOLe2cvFo', type: 'video' },
      ] },
      { label: 'Power BI e Dashboards', value: 'powerbi', description: 'Relatórios interativos e KPIs', courses: [
        { name: 'Power BI Full Course 2025 — 8 Horas (YouTube)', url: 'https://www.youtube.com/watch?v=3u7MQz1EyPY', type: 'video' },
        { name: 'Power BI Tutorial for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=V8FT8aWzKDk', type: 'video' },
      ] },
      { label: 'ETL e Pipelines', value: 'etl', description: 'Extração, transformação e carga de dados', courses: [
        { name: 'ETL Pipeline Tutorial — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=YtLdLBRG2Xw', type: 'video' },
      ] },
    ],
  },
  devops: {
    label: 'DevOps',
    emoji: '⚡',
    subcategories: [
      { label: 'Docker', value: 'docker', description: 'Containers e compose', courses: [
        { name: 'Docker Tutorial for Beginners — Full Course 2025 (TechWorld with Nana)', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE', type: 'video' },
        { name: 'Docker Crash Course — 12 Aulas Completas (YouTube)', url: 'https://www.youtube.com/watch?v=H3CpVrH6z3o', type: 'video' },
      ] },
      { label: 'Kubernetes', value: 'kubernetes', description: 'Orquestração de containers em escala', courses: [
        { name: 'Kubernetes Tutorial for Beginners — Full Course (TechWorld with Nana)', url: 'https://www.youtube.com/watch?v=X48VuDVv0do', type: 'video' },
        { name: 'Kubernetes Crash Course — 30 Min (YouTube)', url: 'https://www.youtube.com/watch?v=s_qiHNvnhIQ', type: 'video' },
      ] },
      { label: 'CI/CD', value: 'cicd', description: 'Pipelines de integração e deploy contínuo', courses: [
        { name: 'CI/CD Pipeline Tutorial for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=Scfpp4VpS5k', type: 'video' },
      ] },
      { label: 'GitHub Actions', value: 'github_actions', description: 'Automação de workflows no GitHub', courses: [
        { name: 'GitHub Actions Tutorial — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=R8_veQiYBjI', type: 'video' },
        { name: 'GitHub Actions Crash Course — Build & Deploy (YouTube)', url: 'https://www.youtube.com/watch?v=U3FnbBxmjrs', type: 'video' },
      ] },
      { label: 'Linux e Shell', value: 'linux_shell', description: 'Administração e scripts bash', courses: [
        { name: 'Linux Crash Course — Tutorial for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=sWbUDq4S6Y8', type: 'video' },
        { name: 'Shell Scripting Tutorial — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=q7qZ4eS23R0', type: 'video' },
      ] },
      { label: 'Monitoramento e Observabilidade', value: 'monitoramento', description: 'Logs, métricas e tracing', courses: [
        { name: 'Prometheus & Grafana Tutorial — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=7gYU5x2nKtI', type: 'video' },
      ] },
    ],
  },
  arquitetura: {
    label: 'Arquitetura de Software',
    emoji: '🧩',
    subcategories: [
      { label: 'Clean Architecture', value: 'clean_architecture', description: 'Arquitetura limpa e dependências', courses: [
        { name: 'Clean Architecture — Guide (Uncle Bob)', url: 'https://www.youtube.com/watch?v=DJtefR1j-Ks', type: 'video' },
        { name: 'Clean Architecture in Node.js — Full Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=CnH3kAXSrmg', type: 'video' },
      ] },
      { label: 'Domain-Driven Design (DDD)', value: 'ddd', description: 'Modelagem de domínio complexo', courses: [
        { name: 'DDD — Domain Driven Design Crash Course (YouTube)', url: 'https://www.youtube.com/watch?v=f9SxmFnZ5YU', type: 'video' },
        { name: 'Domain-Driven Design in Practice (YouTube)', url: 'https://www.youtube.com/watch?v=p77gXkUwKtA', type: 'video' },
      ] },
      { label: 'Microsserviços', value: 'microservicos', description: 'Arquitetura distribuída e eventos', courses: [
        { name: 'Microservices Architecture — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=BkGZ5lHR9RE', type: 'video' },
        { name: 'Microservices with Node.js and Express (YouTube)', url: 'https://www.youtube.com/watch?v=9zUH84n24bc', type: 'video' },
      ] },
      { label: 'Design Patterns', value: 'design_patterns', description: 'Padrões de projeto GoF e beyond', courses: [
        { name: 'Design Patterns in Python — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=tv--MSE1DTo', type: 'video' },
        { name: 'GoF Design Patterns — Master Course (YouTube)', url: 'https://www.youtube.com/watch?v=NU_1StN5Tkw', type: 'video' },
      ] },
      { label: 'SOLID e Princípios', value: 'solid', description: 'Princípios de design orientado a objetos', courses: [
        { name: 'SOLID Principles in 30 Minutes (YouTube)', url: 'https://www.youtube.com/watch?v=QMNz4vfAMXc', type: 'video' },
        { name: 'SOLID — 5 Principles of OOP (YouTube)', url: 'https://www.youtube.com/watch?v=HzlAgb0wTi4', type: 'video' },
      ] },
    ],
  },
  ferramentas: {
    label: 'Ferramentas',
    emoji: '🛠️',
    subcategories: [
      { label: 'VS Code', value: 'vscode', description: 'Extensões, atalhos e produtividade', courses: [
        { name: 'VS Code Tutorial for Beginners — Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=0iqz1cVx5xY', type: 'video' },
      ] },
      { label: 'Figma', value: 'figma', description: 'Design de interfaces e prototipação', courses: [
        { name: 'Figma Tutorial for Beginners — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=jwCmIBJ8Jtc', type: 'video' },
        { name: 'Figma Crash Course — UI/UX Design (YouTube)', url: 'https://www.youtube.com/watch?v=FTFaQWZIXqQ', type: 'video' },
      ] },
      { label: 'Postman / Insomnia', value: 'postman', description: 'Teste e documentação de APIs', courses: [
        { name: 'Postman Tutorial for Beginners — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=VywxPE2KbUs', type: 'video' },
      ] },
      { label: 'Terminal e CLI', value: 'terminal', description: 'Linha de comandos avançada', courses: [
        { name: 'Command Line in 30 Minutes (YouTube)', url: 'https://www.youtube.com/watch?v=Y8Tko2YC5hA', type: 'video' },
        { name: 'Windows Terminal Tips — 2025 (YouTube)', url: 'https://www.youtube.com/watch?v=rgRDLd4RmkE', type: 'video' },
      ] },
    ],
  },
  sistemas_operacionais: {
    label: 'Sistemas Operacionais',
    emoji: '💾',
    subcategories: [
      { label: 'Linux', value: 'linux', description: 'Distribuições, gerenciamento e administração', courses: [
        { name: 'Linux for Beginners — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=sWbUDq4S6Y8', type: 'video' },
        { name: 'Linux Administration Crash Course (YouTube)', url: 'https://www.youtube.com/watch?v=UKe-7aFJW4E', type: 'video' },
      ] },
      { label: 'Windows', value: 'windows', description: 'Administração e automação com PowerShell', courses: [
        { name: 'PowerShell Tutorial for Beginners — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=UVqcdlNfmgI', type: 'video' },
      ] },
      { label: 'macOS', value: 'macos', description: 'Ferramentas de desenvolvimento Apple', courses: [
        { name: 'macOS Terminal Tutorial for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=5oN6MkRcT6I', type: 'video' },
      ] },
      { label: 'Bash e PowerShell', value: 'bash_powershell', description: 'Scripts e automação de tarefas', courses: [
        { name: 'Bash Scripting Tutorial for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=q7qZ4eS23R0', type: 'video' },
        { name: 'PowerShell Scripting Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=UVqcdlNfmgI', type: 'video' },
      ] },
    ],
  },
  redes: {
    label: 'Redes',
    emoji: '🌐',
    subcategories: [
      { label: 'Fundamentos de Redes', value: 'fundamentos_redes', description: 'Modelo OSI, TCP/IP e camadas', courses: [
        { name: 'Computer Networking Full Course (freeCodeCamp)', url: 'https://www.youtube.com/watch?v=qiQR5rdaZC4', type: 'video' },
        { name: 'Redes de Computadores — Curso Completo (YouTube)', url: 'https://www.youtube.com/watch?v=x2Kf-bjDq0I', type: 'video' },
      ] },
      { label: 'HTTP e Protocolos Web', value: 'http', description: 'HTTP/HTTPS, WebSocket e gRPC', courses: [
        { name: 'HTTP Explained — How the Internet Works (YouTube)', url: 'https://www.youtube.com/watch?v=GfXzDLnE2g8', type: 'video' },
      ] },
      { label: 'DNS e CDN', value: 'dns_cdn', description: 'Resolução de nomes e distribuição de conteúdo', courses: [
        { name: 'DNS Explained — How the Domain Name System Works (YouTube)', url: 'https://www.youtube.com/watch?v=mpQZUcp-RgI', type: 'video' },
      ] },
      { label: 'VPN e Firewalls', value: 'vpn_firewall', description: 'Segurança e isolamento de rede', courses: [
        { name: 'VPN & Firewall Explained — Networking Basics (YouTube)', url: 'https://www.youtube.com/watch?v=b5MxL8XQbKQ', type: 'video' },
      ] },
    ],
  },
  hardware: {
    label: 'Hardware e Eletrônica',
    emoji: '🔌',
    subcategories: [
      { label: 'Arduino', value: 'arduino', description: 'Microcontroladores e prototipagem', courses: [
        { name: 'Arduino Tutorial for Beginners — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=FH81s6zKE8o', type: 'video' },
      ] },
      { label: 'ESP32 e IoT', value: 'esp32', description: 'Conectividade e sensores integrados', courses: [
        { name: 'ESP32 Crash Course for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=o7MYLqP8PCU', type: 'video' },
      ] },
      { label: 'Raspberry Pi', value: 'raspberry', description: 'Computador single-board para projetos e servidores', courses: [
        { name: 'Raspberry Pi Full Course for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=2LkiR4S1LHk', type: 'video' },
      ] },
      { label: 'Robótica', value: 'robotica', description: 'Motores, sensores e automação física', courses: [
        { name: 'Robótica com Arduino — Curso Completo (YouTube)', url: 'https://www.youtube.com/watch?v=IYkW5vK9z8I', type: 'video' },
      ] },
    ],
  },
  testes: {
    label: 'Testes de Software',
    emoji: '🧪',
    subcategories: [
      { label: 'Testes Unitários', value: 'unitarios', description: 'Jest, Vitest e testes isolados', courses: [
        { name: 'JavaScript Unit Testing for Beginners — Jest Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=FgnKCZ6G6XA', type: 'video' },
        { name: 'Vitest Crash Course — Testing with Vite (YouTube)', url: 'https://www.youtube.com/watch?v=MgNRkZ4h0Kk', type: 'video' },
      ] },
      { label: 'Testes de Integração', value: 'integracao', description: 'Testes entre módulos e serviços', courses: [
        { name: 'Integration Testing Tutorial — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=dRP2a0YF33w', type: 'video' },
      ] },
      { label: 'E2E (End-to-End)', value: 'e2e', description: 'Cypress, Playwright e fluxos completos', courses: [
        { name: 'Playwright Crash Course — E2E Testing (YouTube)', url: 'https://www.youtube.com/watch?v=_JlMwteeUzY', type: 'video' },
        { name: 'Cypress Tutorial for Beginners — Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=5XQxy2K4UbA', type: 'video' },
      ] },
      { label: 'TDD e BDD', value: 'tdd_bdd', description: 'Desenvolvimento guiado por testes', courses: [
        { name: 'Test Driven Development Tutorial (YouTube)', url: 'https://www.youtube.com/watch?v=Jv2uxzhPzTA', type: 'video' },
      ] },
    ],
  },
  git: {
    label: 'Git e Versionamento',
    emoji: '📦',
    subcategories: [
      { label: 'Git Básico', value: 'git_basico', description: 'Init, add, commit, branch e merge', courses: [
        { name: 'Git and GitHub Crash Course for Beginners (YouTube)', url: 'https://www.youtube.com/watch?v=SWYqp7iY_Tc', type: 'video' },
        { name: 'Curso de Git e GitHub (Curso em Vídeo)', url: 'https://www.youtube.com/playlist?list=PLHz_AreHm4dkeGv1m0L2EYk_3a4pB4K1pH', type: 'video' },
      ] },
      { label: 'GitHub e GitLab', value: 'github_gitlab', description: 'PRs, issues, reviews e CI/CD', courses: [
        { name: 'GitHub Pull Requests and Code Reviews — Best Practices (YouTube)', url: 'https://www.youtube.com/watch?v=P8p-SyYq0Lw', type: 'video' },
      ] },
      { label: 'Git Flow e Trunk-Based', value: 'git_flow', description: 'Estratégias de branching', courses: [
        { name: 'Git Flow vs Trunk-Based Development (YouTube)', url: 'https://www.youtube.com/watch?v=O1HJYkS0m7Q', type: 'video' },
      ] },
      { label: 'Commits e Histórico', value: 'commits', description: 'Conventional commits e rebase', courses: [
        { name: 'Conventional Commits Explained — Best Practices (YouTube)', url: 'https://www.youtube.com/watch?v=1wHDOHsJ6W4', type: 'video' },
      ] },
    ],
  },
  carreira: {
    label: 'Carreira',
    emoji: '💼',
    subcategories: [
      { label: 'Portfólio', value: 'portfolio', description: 'Como construir e apresentar projetos', courses: [
        { name: 'How to Build a Developer Portfolio (YouTube)', url: 'https://www.youtube.com/watch?v=31t0G2MuVX4', type: 'video' },
      ] },
      { label: 'Currículo e LinkedIn', value: 'curriculo', description: 'Otimização do perfil profissional', courses: [
        { name: 'Como Criar um Currículo de Dev — Dicas Práticas (YouTube)', url: 'https://www.youtube.com/watch?v=w2E7OY3d1hE', type: 'video' },
        { name: 'LinkedIn para Desenvolvedores — Full Guide (YouTube)', url: 'https://www.youtube.com/watch?v=wTjNdJi5VY0', type: 'video' },
      ] },
      { label: 'Entrevistas Técnicas', value: 'entrevistas', description: 'Algoritmos, system design e behavioral', courses: [
        { name: 'Coding Interview University (GitHub — John Washam)', url: 'https://github.com/jwasham/coding-interview-university', type: 'site' },
        { name: 'System Design Interview Full Course (YouTube)', url: 'https://www.youtube.com/watch?v=0hOODfmqj9g', type: 'video' },
      ] },
      { label: 'Freelancing', value: 'freelancing', description: 'Gestão de clientes e precificação', courses: [
        { name: 'Freelancing for Developers — How to Start (YouTube)', url: 'https://www.youtube.com/watch?v=J0n8yS4qM1E', type: 'video' },
      ] },
    ],
  },
};

// ─────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────

function buildCategoryMenu() {
  const entries = Object.entries(courseData);
  const options = entries.map(([key, cat]) => ({
    label: `${cat.emoji} ${cat.label}`,
    description: `${cat.subcategories.length} subcategorias disponíveis`,
    value: key,
  }));

  return new StringSelectMenuBuilder()
    .setCustomId('course-category')
    .setPlaceholder('📚 Escolha uma área')
    .addOptions(options);
}

function buildSubcategoryMenu(categoryKey) {
  const cat = courseData[categoryKey];
  const options = cat.subcategories.map((sub) => ({
    label: sub.label,
    description: sub.description,
    value: `${categoryKey}:${sub.value}`,
  }));

  return new StringSelectMenuBuilder()
    .setCustomId('course-subcategory')
    .setPlaceholder(`📂 ${cat.label} — escolha o assunto`)
    .addOptions(options);
}

function formatCourses(subcategory) {
  if (!subcategory.courses || subcategory.courses.length === 0) {
    return { description: 'Nenhum curso disponível ainda. Em breve teremos conteúdo aqui!', fields: [] };
  }

  const typeEmoji = { video: '🎬', site: '🌐', curso: '📚', livro: '📖', artigo: '📝' };
  const typeLabel = { video: 'Vídeo', site: 'Site', curso: 'Curso', livro: 'Livro', artigo: 'Artigo' };

  const fields = subcategory.courses.map((c) => ({
    name: `${typeEmoji[c.type] || '•'} ${typeLabel[c.type] || 'Recurso'}`,
    value: `**[${c.name}](${c.url})**`,
    inline: false,
  }));

  return { description: `**${subcategory.courses.length}** recurso${subcategory.courses.length > 1 ? 's' : ''} encontrado${subcategory.courses.length > 1 ? 's' : ''}:`, fields };
}

// ─────────────────────────────────────────────────────────
// Command
// ─────────────────────────────────────────────────────────

module.exports = {
  name: 'cursos',
  aliases: ['courses', 'curso'],
  description: 'Lista categorizada de cursos, gratuitos ou pagos, para aprender e/ou fortalecer seus conhecimentos.',
  category: 'content',
  cooldown: 5,
  guildOnly: false,

  async execute(message) {
    const userId = message.author.id;
    const filter = (i) => i.user.id === userId;

    // ── Tela inicial: categorias ──

    const categoryEmbed = Embed.custom({
      color: '#5865F2',
      title: '📚  Cursos Gratuitos',
      description: [
        'Explore nossa biblioteca de cursos organizados por área de conhecimento.',
        '',
        '> Selecione uma **categoria** abaixo para ver os assuntos disponíveis.',
      ].join('\n'),
      footer: { text: `${Object.keys(courseData).length} categorias disponíveis` },
    });

    const categoryRow = new ActionRowBuilder().addComponents(buildCategoryMenu());
    const reply = await message.channel.send({ embeds: [categoryEmbed], components: [categoryRow] });

    // ── Loop de navegação ──

    while (true) {
      let collected;

      try {
        collected = await reply.awaitMessageComponent({ filter, time: 60000 });
      } catch {
        const timeout = Embed.warning({
          title: '⏱️  Tempo Esgotado',
          description: 'Sessão expirada por inatividade.\nUse o comando novamente para continuar.',
        });
        return reply.edit({ embeds: [timeout], components: [] }).catch(() => {});
      }

      // Botão "Voltar" → volta ao menu de categorias
      if (collected.isButton()) {
        const categoryEmbed = Embed.custom({
          color: '#5865F2',
          title: '📚  Cursos Gratuitos',
          description: [
            'Explore nossa biblioteca de cursos organizados por área de conhecimento.',
            '',
            '> Selecione uma **categoria** abaixo para ver os assuntos disponíveis.',
          ].join('\n'),
          footer: { text: `${Object.keys(courseData).length} categorias disponíveis` },
        });

        const categoryRow = new ActionRowBuilder().addComponents(buildCategoryMenu());
        await collected.update({ embeds: [categoryEmbed], components: [categoryRow] });
        continue;
      }

      // Select menu de categorias
      if (collected.customId === 'course-category') {
        const categoryKey = collected.values[0];
        const category = courseData[categoryKey];
        if (!category) continue;

        const subEmbed = Embed.custom({
          color: '#5865F2',
          title: `${category.emoji}  ${category.label}`,
          description: [
            `Explore os assuntos de **${category.label}**.`,
            '',
            '> Selecione um **tópico** abaixo para ver os cursos disponibles.',
          ].join('\n'),
          author: { name: `${category.emoji} ${category.label}`, icon: 'https://i.imgur.com/4M34hi2.png' },
          footer: { text: `${category.subcategories.length} tópicos disponíveis` },
        });

        const backBtn = new ButtonBuilder()
          .setCustomId('back-to-categories')
          .setLabel('Voltar')
          .setEmoji('◀️')
          .setStyle(ButtonStyle.Secondary);

        const subRow = new ActionRowBuilder().addComponents(buildSubcategoryMenu(categoryKey));
        const btnRow = new ActionRowBuilder().addComponents(backBtn);

        await collected.update({ embeds: [subEmbed], components: [subRow, btnRow] });
        continue;
      }

      // Select menu de subcategorias
      if (collected.customId === 'course-subcategory') {
        const [categoryKey, subKey] = collected.values[0].split(':');
        const category = courseData[categoryKey];
        const subcategory = category?.subcategories.find((s) => s.value === subKey);
        if (!subcategory) continue;

        const { description: courseDescription, fields: courseFields } = formatCourses(subcategory);

        const courseEmbed = Embed.custom({
          color: '#5865F2',
          title: `${subcategory.label}`,
          description: courseDescription,
          author: { name: `${category.emoji}  ${category.label}  ›  ${subcategory.label}`, icon: 'https://i.imgur.com/4M34hi2.png' },
          fields: courseFields,
          footer: { text: 'Todos os recursos listados são gratuitos' },
        });

        await collected.update({ embeds: [courseEmbed], components: [] });
        return;
      }
    }
  },
};
