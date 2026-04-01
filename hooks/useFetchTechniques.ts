import { useQuery } from "@tanstack/react-query";

export interface Technique {
    id: string;
    name: string;
    description: string;
    whenToUse: string[];
    template: string;
    example: string;
    advantages: string[];
}

const techniques: Technique[] = [
    {
        id: "zero-shot",
        name: "Zero-Shot Prompting",
        description:
            "Zero-Shot Prompting é uma técnica que consiste em pedir para a IA realizar uma tarefa sem dar nenhum exemplo anterior. É como dar uma ordem direta esperando que ela já saiba o que fazer.\n\n**Exemplos:**\n- 'Traduza este texto para o inglês.'\n- 'Resuma o parágrafo abaixo em uma frase.'",
        whenToUse: [
            "Tarefas simples de classificação (ex: Sentimento positivo ou negativo).",
            "Traduções diretas entre idiomas bem documentados.",
            "Resumo de textos curtos e informativos.",
            "Geração de ideias criativas ou brainstorming inicial.",
        ],
        template:
            "CONTEXTO: [Opcional] Defina o papel da IA\n+\nINSTRUÇÃO: Descreva a tarefa de forma clara e direta\n+\nINPUT: [Conteúdo a ser processado]",
        example:
            "Traduza a seguinte frase para o francês: 'A inteligência artificial está transformando o mundo da tecnologia.'",
        advantages: [
            "Rapidez: Ideal para iterações rápidas e testes de sanidade iniciais.",
            "Menor Custo: Prompts mais curtos consomem menos tokens.",
            "Versatilidade: Permite que o modelo explore toda a sua base de conhecimento.",
        ],
    },
    {
        id: "few-shot",
        name: "Few-Shot Prompting",
        description:
            "Few-Shot Prompting é uma técnica que fornece alguns exemplos de 'pergunta e resposta' para a IA antes de fazer o pedido real. Isso ajuda a máquina a entender exatamente o formato e o estilo que você deseja.\n\n**Exemplos:**\n- Mostrar 3 exemplos de como classificar e-mails como 'Spam' ou 'Importante' antes de enviar o novo e-mail.\n- Dar exemplos de como transformar frases informais em formais.",
        whenToUse: [
            "Para tarefas que exigem um formato de saída muito específico.",
            "Quando o modelo não está intrinsecamente treinado para o formato desejado.",
            "Crucial para tarefas de classificação ou extração de dados.",
        ],
        template:
            "[Exemplo 1: Entrada] -> [Exemplo 1: Saída]. [Exemplo 2: Entrada] -> [Exemplo 2: Saída]. [Instrução final]. [Nova Entrada] ->",
        example:
            "Classifique o sentimento das avaliações:\n1. 'Odiei o produto, quebrou em um dia.' -> Negativo\n2. 'Excelente custo-benefício, recomendo.' -> Positivo\n3. 'Entrega rápida, mas a cor é diferente da foto.' ->",
        advantages: [
            "Melhora Significativa na Precisão: Reduz a ambiguidade.",
            "Define o Formato: Garante que a saída siga o padrão fornecido.",
            "Rápida Adaptação: Permite que o modelo se adapte a novos domínios.",
        ],
    },
    {
        id: "follow-up",
        name: "Prompt de Follow-Up",
        description:
            "Prompt de Follow-Up é uma técnica que utiliza a continuação de uma conversa para refinar ou aprofundar um resultado. Em vez de tentar resolver tudo em um único comando, você vai 'lapidando' a resposta da IA através de novas perguntas.\n\n**Exemplos:**\n- 'Gostei do texto, agora deixe ele mais curto.'\n- 'Explique melhor o terceiro ponto que você mencionou.'",
        whenToUse: [
            "Refinamento de respostas anteriores",
            "Exploração profunda de um tópico",
        ],
        template:
            "[Pergunta Inicial] -> [Resposta] -> [Pergunta de Acompanhamento]",
        example:
            "Explique como funciona um motor elétrico. [IA responde]. Agora, compare-o com um motor a combustão interna, destacando a eficiência energética.",
        advantages: ["Melhoria iterativa", "Contexto preservado"],
    },
    {
        id: "meta-prompt",
        name: "Meta-Prompt",
        description:
            "Meta-Prompt é uma técnica que pede para a própria IA criar o melhor prompt para você. É excelente quando você sabe o que quer, mas não sabe como escrever a instrução perfeita.\n\n**Exemplos:**\n- 'Crie um prompt para que uma IA me ajude a planejar uma viagem de 7 dias para o Japão.'\n- 'Escreva o comando ideal para gerar um código Python que organize planilhas.'",
        whenToUse: ["Quando você não sabe como estruturar um prompt complexo"],
        template:
            "Você é um especialista em Prompt Engineering. Crie um prompt para [Tarefa].",
        example:
            "Eu quero criar um guia de estudos para aprender Python do zero. Crie o melhor prompt possível para que uma IA gere esse guia de forma estruturada, incluindo exercícios práticos e recursos recomendados.",
        advantages: ["Eficiência", "Qualidade superior"],
    },
    {
        id: "refinamento",
        name: "Refinamento de Perguntas",
        description:
            "Refinamento de Perguntas é uma técnica que inverte o jogo: você pede para a IA te fazer perguntas antes de ela dar a resposta final. Isso garante que ela tenha todas as informações necessárias para não errar.\n\n**Exemplos:**\n- 'Quero criar um plano de dieta. Antes de começar, me faça 5 perguntas sobre minha rotina e objetivos.'\n- 'Vou escrever um livro. Me pergunte sobre os personagens antes de sugerir a trama.'",
        whenToUse: [
            "Consultoria",
            "Tarefas complexas onde a clareza é essencial",
        ],
        template:
            "Antes de responder, faça 3 perguntas para entender melhor o que eu preciso.",
        example:
            "Quero melhorar a produtividade da minha equipe de marketing. Antes de me dar sugestões, faça 5 perguntas específicas sobre nossos processos atuais, ferramentas e desafios para que suas recomendações sejam realmente úteis.",
        advantages: ["Clareza", "Precisão"],
    },
    {
        id: "verificacao-cognitiva",
        name: "Verificação Cognitiva",
        description:
            "Verificação Cognitiva é uma técnica que faz a IA 'pensar alto' e conferir seus próprios passos antes de entregar o resultado. Ela cria perguntas para si mesma para garantir que a lógica está correta.\n\n**Exemplos:**\n- 'Resolva este problema de física, mas antes verifique se as unidades de medida estão corretas.'\n- 'Analise este contrato e confirme se não há cláusulas conflitantes antes de resumir.'",
        whenToUse: ["Raciocínio lógico", "Resolução de problemas matemáticos"],
        template:
            "Pense passo a passo e verifique cada etapa antes de concluir.",
        example:
            "Determine se a seguinte afirmação é verdadeira e explique o porquê: 'O som viaja mais rápido na água do que no ar'. Antes de responder, verifique as propriedades físicas de ambos os meios que afetam a velocidade do som.",
        advantages: ["Redução de alucinações", "Lógica sólida"],
    },
    {
        id: "persona",
        name: "Persona do Usuário",
        description:
            "Persona do Usuário é uma técnica que define quem VOCÊ é para a IA, para que ela adapte a linguagem. A resposta para um especialista será muito diferente da resposta para uma criança.\n\n**Exemplos:**\n- 'Explique buracos negros como se eu tivesse 5 anos.'\n- 'Aja como se eu fosse um CEO experiente e resuma este relatório financeiro.'",
        whenToUse: ["Educação", "Suporte ao cliente"],
        template: "Eu sou um [Perfil]. Explique [Tópico] para mim.",
        example:
            "Eu sou um investidor iniciante que nunca ouviu falar de criptomoedas. Explique o que é o Bitcoin e como funciona a tecnologia blockchain de uma forma que eu consiga entender os riscos e benefícios.",
        advantages: ["Personalização", "Acessibilidade"],
    },
    {
        id: "role-prompting",
        name: "Role Prompting",
        description:
            "Role Prompting é uma técnica que dá um 'cargo' ou papel para a IA. Ao dizer que ela é um especialista, ela assume o tom de voz e o conhecimento técnico daquela profissão.\n\n**Exemplos:**\n- 'Aja como um advogado sênior e revise este contrato.'\n- 'Você é um guia turístico em Roma. Me dê dicas de lugares pouco conhecidos.'",
        whenToUse: ["Simulações", "Escrita criativa", "Consultoria técnica"],
        template: "Você é um [Papel]. Sua tarefa é [Tarefa].",
        example:
            "Você é um experiente revisor de código (Code Reviewer). Analise o seguinte trecho de código em JavaScript e sugira melhorias de performance, segurança e legibilidade: [Código].",
        advantages: ["Foco", "Autoridade no tom"],
    },
    {
        id: "ancoragem",
        name: "Ancoragem de Memória",
        description:
            "Ancoragem de Memória é uma técnica que fornece um documento ou texto específico como base para a resposta. Isso evita que a IA invente coisas (alucinação) e foque apenas no que você enviou.\n\n**Exemplos:**\n- 'Com base neste manual da empresa, responda como configurar o Wi-Fi.'\n- 'Use apenas as informações deste PDF para criar o resumo.'",
        whenToUse: [
            "RAG (Retrieval-Augmented Generation)",
            "Análise de documentos",
        ],
        template: "Com base no texto abaixo: [Texto]. Responda: [Pergunta].",
        example:
            "Com base no seguinte resumo do livro 'Sapiens': [Resumo]. Quais foram as três grandes revoluções que o autor descreve como fundamentais para a história da humanidade?",
        advantages: ["Factualidade", "Confiabilidade"],
    },
    {
        id: "chain-of-thought",
        name: "Cadeia de Pensamento (Chain of Thought)",
        description:
            "Cadeia de Pensamento é uma técnica que obriga a IA a mostrar o passo a passo do raciocínio antes de dar a resposta final. É essencial para problemas de lógica ou matemática.\n\n**Exemplos:**\n- 'Resolva este enigma e explique o raciocínio por trás de cada pista.'\n- 'Calcule o lucro da loja pensando passo a passo.'",
        whenToUse: ["Matemática", "Lógica", "Decisões complexas"],
        template: "Pense passo a passo.",
        example:
            "Se uma loja vende 5 camisetas por R$ 100,00 e cada camiseta custa R$ 12,00 para ser produzida, qual é o lucro total da loja se ela vender 20 camisetas? Pense passo a passo para chegar ao resultado.",
        advantages: ["Transparência", "Precisão em lógica"],
    },
    {
        id: "dois-passos",
        name: "Prompt de Dois Passos",
        description:
            "Prompt de Dois Passos é uma técnica que divide uma tarefa grande em duas partes: primeiro a IA analisa e depois ela executa. Isso evita que ela se perca em instruções complicadas.\n\n**Exemplos:**\n- 'Passo 1: Liste os ingredientes da receita. Passo 2: Crie uma lista de compras baseada neles.'\n- 'Passo 1: Identifique os erros no código. Passo 2: Corrija-os.'",
        whenToUse: ["Tradução técnica", "Resumo crítico"],
        template: "Passo 1: Analise o texto. Passo 2: Execute a tarefa.",
        example:
            "Passo 1: Extraia todos os nomes de empresas e valores monetários deste artigo de notícias: [Artigo]. Passo 2: Com base nessas informações, crie uma tabela comparativa de investimentos.",
        advantages: ["Estrutura", "Qualidade"],
    },
    {
        id: "layering",
        name: "Empilhamento de prompts (Prompt Layering)",
        description:
            "Empilhamento de prompts é uma técnica que constrói um resultado complexo usando várias interações seguidas. O resultado da primeira vira a base para a segunda, e assim por diante.\n\n**Exemplos:**\n- 'Gere 5 nomes para um café. (IA responde). Agora escolha o melhor e crie um slogan.'\n- 'Crie um esboço de um livro. (IA responde). Agora escreva o primeiro capítulo.'",
        whenToUse: ["Desenvolvimento de software", "Escrita de livros"],
        template: "[Prompt 1] -> [Prompt 2 usando saída do 1] -> [Prompt 3]",
        example:
            "1. Gere 5 ideias de nomes para uma marca de café sustentável. 2. Escolha o melhor nome e crie um slogan criativo. 3. Com base no nome e slogan, descreva a identidade visual da marca.",
        advantages: ["Complexidade gerenciável", "Consistência"],
    },
    {
        id: "self-consistency",
        name: "Autoconsistência (Self-Consistency)",
        description:
            "Autoconsistência é uma técnica que pede para a IA resolver o mesmo problema de 3 formas diferentes e depois escolher a resposta que mais se repetiu. Isso garante precisão máxima.\n\n**Exemplos:**\n- 'Resolva este cálculo de 3 maneiras e me dê o resultado mais comum.'\n- 'Analise este problema de lógica por 3 caminhos diferentes para confirmar a resposta.'",
        whenToUse: ["Tarefas onde há uma resposta correta objetiva"],
        template:
            "Gere 3 caminhos de raciocínio diferentes para este problema e selecione a conclusão mais comum.",
        example:
            "Resolva este enigma lógico de 3 maneiras diferentes: [Enigma]. Compare as conclusões e apresente a resposta final mais consistente entre os diferentes caminhos de raciocínio.",
        advantages: ["Robustez", "Precisão extrema"],
    },
    {
        id: "iterative",
        name: "Prompt iterativo (Iterative Prompting)",
        description:
            "Prompt iterativo é uma técnica de melhoria contínua. Você vai dando feedback para a IA ('mais formal', 'menos técnico', 'adicione isso') até que o resultado esteja perfeito.\n\n**Exemplos:**\n- 'Escreva um e-mail. (IA escreve). Agora deixe ele mais amigável.'\n- 'Crie um logo em código SVG. (IA responde). Agora mude a cor para azul.'",
        whenToUse: ["Design de prompts", "Criação de conteúdo"],
        template: "[Prompt] -> [Feedback] -> [Prompt Refinado]",
        example:
            "Escreva um e-mail formal solicitando uma parceria comercial. [IA escreve]. Agora, torne o tom mais persuasivo e adicione uma seção destacando os benefícios mútuos da colaboração.",
        advantages: ["Perfeccionismo", "Controle total"],
    },
];

export function useFetchTechniques() {
    return useQuery({
        queryKey: ["techniques"],
        queryFn: async () => {
            // Simulate API delay
            await new Promise((resolve) => setTimeout(resolve, 500));
            return techniques;
        },
    });
}
