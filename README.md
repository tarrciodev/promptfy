# Promptify 🧠✨

> Domine a arte do Prompt Engineering com explicações detalhadas, casos de uso reais e um playground interativo baseado no Google Gemini.

## 🌟 Sobre o Projeto

Promptify é uma plataforma de alto desempenho projetada para transformar a escrita de prompts em uma habilidade técnica. Utilizando o **Next.js 15** e o **Payload CMS 3.x**, a plataforma oferece uma experiência moderna de gerenciamento de conteúdo e um playground de IA integrado.

## 🚀 Funcionalidades Principais

*   **14 Técnicas de Prompt Engineering:** De Chain-of-Thought (CoT) a Persona Pattern, com explicações estruturadas.
*   **Playground Interativo PRO:** Teste técnicas em tempo real com integração direta à API do Google Gemini.
*   **Gestão de Prompts:** Salve, edite e organize seus melhores prompts diretamente no dashboard.
*   **Payload CMS 3.x Admin:** Área administrativa robusta para gestão de coleções e usuários.
*   **Library & Blog:** Recursos educacionais atualizados sobre as últimas tendências de IA.

## 🛠️ Tecnologias Utilizadas

*   **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
*   **CMS:** [Payload CMS 3.x](https://payloadcms.com/) (Beta/Stable Integration)
*   **Database:** [PostgreSQL (Supabase)](https://supabase.com/) & [Prisma](https://www.prisma.io/)
*   **IA:** [Google Gemini API](https://ai.google.dev/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Framer Motion](https://www.framer.com/motion/)
*   **UI Components:** [Radix UI](https://www.radix-ui.com/) & [Shadcn UI](https://ui.shadcn.com/)

## ⚙️ Instalação e Execução Local

### 1. Clonar e Instalar
```bash
git clone https://github.com/tarrciodev/promptfy.git
cd promptfy
pnpm install # ou npm install
```

### 2. Variáveis de Ambiente
Crie um arquivo `.env` na raiz:
```env
DATABASE_URL="sua_url_postgre"
DIRECT_URL="sua_url_direta_postgre"
PAYLOAD_SECRET="seu_segredo_payload"
GEMINI_API_KEY="sua_chave_gemini"
NEXT_PUBLIC_SERVER_URL="http://localhost:3000"
```

### 3. Configurar Banco de Dados
```bash
npx prisma generate
npx prisma db push
```

### 4. Rodar o Projeto
```bash
npm run dev
```
O app estará em `http://localhost:3000`, e o painel admin em `/admin`.

## 🤝 Contribuição

Contribuições são bem-vindas!
1. Fork o projeto.
2. Crie sua Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`).
4. Push para a Branch (`git push origin feature/AmazingFeature`).
5. Abra um Pull Request.

## ✍️ Autor

*   **Tarcísio Teixeira** - [@tarrciodev](https://linkedin.com/in/tarrciodev/)

---
*Desenvolvido com foco em performance e design premium.*
