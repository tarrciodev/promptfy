import 'dotenv/config'
import { PrismaClient, Role } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'

const pool = new pg.Pool({ 
  connectionString: process.env.DIRECT_URL,
  ssl: { rejectUnauthorized: false } 
})
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('🌱 Seeding database...')

  // 1. Seed Users with provided credentials
  const admin = await prisma.user.upsert({
    where: { email: 'tarcisio.devmaster@gmail.com' },
    update: {
      password: 'Rick2000??',
      role: Role.ADMIN,
    },
    create: {
      email: 'tarcisio.devmaster@gmail.com',
      name: 'Admin Promptfy',
      password: 'Rick2000??',
      role: Role.ADMIN,
    },
  })

  const user = await prisma.user.upsert({
    where: { email: 'tarcisioteixeira0@gmail.com' },
    update: {
      password: 'Rick2000??',
      role: Role.USER,
    },
    create: {
      email: 'tarcisioteixeira0@gmail.com',
      name: 'João Silva',
      password: 'Rick2000??',
      role: Role.USER,
    },
  })

  console.log('✅ Users (Admin/User) seeded')

  // 2. Seed Techniques
  const techniques = [
    {
      slug: 'chain-of-thought',
      title: 'Chain-of-Thought (CoT)',
      description: 'Incentiva o modelo a mostrar seu raciocínio passo a passo antes de chegar a uma resposta final.',
      examples: [
        {
          title: 'Problema de Matemática',
          content: 'Pergunta: Se eu tenho 3 maçãs e compro mais 2, quantas eu tenho? \nResposta: Primeiro, comece com 3. Adicione 2. O total é 5.',
        },
      ],
    },
    {
      slug: 'few-shot',
      title: 'Few-Shot Learning',
      description: 'Fornece alguns exemplos de entrada e saída para que o modelo entenda o padrão desejado.',
      examples: [
        {
          title: 'Classificação de Sentimento',
          content: 'Texto: Eu amo isso! -> Sentimento: Positivo\nTexto: Isso é horrível. -> Sentimento: Negativo\nTexto: O dia está bonito. -> Sentimento:',
        },
      ],
    },
    {
      slug: 'zero-shot',
      title: 'Zero-Shot Prompting',
      description: 'O modelo recebe uma tarefa sem nenhum exemplo prévio, confiando apenas no seu conhecimento base.',
      examples: [
        {
          title: 'Tradução Direta',
          content: 'Traduza "Hello world" para o Português.',
        },
      ],
    },
    {
      slug: 'persona-pattern',
      title: 'Persona Pattern',
      description: 'Instrui o modelo a agir como um personagem, profissional ou entidade específica.',
      examples: [
        {
          title: 'Especialista em Marketing',
          content: 'Aja como um especialista em marketing digital sênior. Crie uma estratégia de lançamento para um novo SaaS.',
        },
      ],
    },
    {
      slug: 'self-correction',
      title: 'Self-Correction',
      description: 'Pede ao modelo para revisar sua própria resposta em busca de erros ou melhorias.',
      examples: [
        {
          title: 'Refinamento de Código',
          content: 'Revise o código acima e identifique possíveis gargalos de performance ou falhas de segurança.',
        },
      ],
    },
    {
      slug: 'knowledge-generation',
      title: 'Knowledge Generation',
      description: 'Solicita ao modelo que gere fatos ou conhecimentos sobre um tema antes de realizar uma tarefa complexa.',
      examples: [
        {
          title: 'Contextualização Histórica',
          content: 'Gere 5 fatos sobre a Revolução Industrial e depois explique seu impacto na economia moderna.',
        },
      ],
    },
    {
      slug: 'template-filling',
      title: 'Template Filling',
      description: 'Usa espaços reservados (placeholders) para estruturar a saída do modelo de forma rigorosa.',
      examples: [
        {
          title: 'Gerador de E-mail',
          content: 'Preencha o seguinte template: [Saudação], [Nome], estou entrando em contato sobre [Assunto].',
        },
      ],
    },
    {
      slug: 'role-play',
      title: 'Role-Play',
      description: 'Semelhante ao Persona, mas focado em simular uma interação ou cenário específico.',
      examples: [
        {
          title: 'Simulação de Entrevista',
          content: 'Simule uma entrevista de emprego para o cargo de Engenheiro de Software na Google. Você é o entrevistador.',
        },
      ],
    },
    {
      slug: 'iterative-refinement',
      title: 'Iterative Refinement',
      description: 'O processo de melhorar a saída através de múltiplos prompts sucessivos.',
      examples: [
        {
          title: 'Escrita Criativa',
          content: 'Escreva um parágrafo sobre o mar. Agora adicione mais suspense. Agora mude o tom para melancólico.',
        },
      ],
    },
    {
      slug: 'summarization-pattern',
      title: 'Summarization Pattern',
      description: 'Técnicas variadas para destilar informações longas em pontos-chave essenciais.',
      examples: [
        {
          title: 'TL;DR de Artigo',
          content: 'Resuma o texto abaixo em 3 bullet points focados em ações práticas.',
        },
      ],
    },
    {
      slug: 'question-answer-pattern',
      title: 'Question-Answer Pattern',
      description: 'Estrutura o prompt como um FAQ ou sessões de perguntas e respostas para extrair dados específicos.',
      examples: [
        {
          title: 'Extração de Dados',
          content: 'P: Quem é o autor? R: ... P: Quando foi publicado? R: ...',
        },
      ],
    },
    {
      slug: 'contrastive-prompting',
      title: 'Contrastive Prompting',
      description: 'Pede ao modelo para comparar duas abordagens ou conceitos para destacar diferenças.',
      examples: [
        {
          title: 'SQL vs NoSQL',
          content: 'Compare os benefícios de usar bancos de dados SQL em relação ao NoSQL para sistemas de alta disponibilidade.',
        },
      ],
    },
    {
      slug: 'tree-of-thoughts',
      title: 'Tree of Thoughts (ToT)',
      description: 'Explora múltiplos caminhos de pensamento simultâneos para resolver problemas complexos.',
      examples: [
        {
          title: 'Resolução de Quebra-cabeça',
          content: 'Considere 3 abordagens diferentes para resolver este problema lógico. Avalie a probabilidade de sucesso de cada uma.',
        },
      ],
    },
    {
      slug: 'chain-of-verification',
      title: 'Chain Of Verification (CoVe)',
      description: 'O modelo gera uma resposta, cria perguntas de verificação e refina a resposta final com base nelas.',
      examples: [
        {
          title: 'Checagem de Fatos',
          content: 'Responda à pergunta "Quem descobriu o Brasil?". Agora liste 3 perguntas para verificar se essa informação está correta.',
        },
      ],
    },
  ]

  for (const tech of techniques) {
    await prisma.technique.upsert({
      where: { slug: tech.slug },
      update: {
        description: tech.description,
        title: tech.title,
      },
      create: {
        slug: tech.slug,
        title: tech.title,
        description: tech.description,
        examples: {
          create: tech.examples,
        },
      },
    })
  }

  console.log('✅ 14 Techniques seeded')
}

main()
  .then(async () => {
    await prisma.$disconnect()
    console.log('🏁 Seeding finished successfully!')
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
