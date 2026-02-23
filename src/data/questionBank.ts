export interface QuestionTemplate {
  id: string;
  text: string;
  type: 'scale' | 'multiple' | 'text' | 'boolean';
  category: 'technical' | 'behavioral' | 'cultural' | 'experience';
  skill?: string;
  level?: 'junior' | 'pleno' | 'senior' | 'especialista';
  weight: number;
  options?: string[];
}

export const questionBank: QuestionTemplate[] = [
  // PERGUNTAS TÉCNICAS - REACT
  {
    id: 'react_hooks_experience',
    text: 'Como você avalia sua experiência com React Hooks?',
    type: 'scale',
    category: 'technical',
    skill: 'React',
    level: 'pleno',
    weight: 3,
  },
  {
    id: 'react_state_management',
    text: 'Qual sua experiência com gerenciamento de estado no React?',
    type: 'multiple',
    category: 'technical',
    skill: 'React',
    level: 'senior',
    weight: 3,
    options: ['useState/useReducer', 'Context API', 'Redux', 'Zustand', 'Recoil', 'Nenhuma']
  },
  {
    id: 'react_performance',
    text: 'Descreva técnicas que você usa para otimizar performance em React',
    type: 'text',
    category: 'technical',
    skill: 'React',
    level: 'senior',
    weight: 2,
  },

  // PERGUNTAS TÉCNICAS - TYPESCRIPT
  {
    id: 'typescript_types',
    text: 'Como você avalia seu conhecimento em TypeScript?',
    type: 'scale',
    category: 'technical',
    skill: 'TypeScript',
    level: 'pleno',
    weight: 2,
  },
  {
    id: 'typescript_advanced',
    text: 'Você tem experiência com tipos avançados em TypeScript?',
    type: 'multiple',
    category: 'technical',
    skill: 'TypeScript',
    level: 'senior',
    weight: 2,
    options: ['Generics', 'Utility Types', 'Conditional Types', 'Template Literal Types', 'Nenhuma']
  },

  // PERGUNTAS TÉCNICAS - JAVASCRIPT
  {
    id: 'javascript_es6',
    text: 'Como você avalia seu conhecimento em JavaScript ES6+?',
    type: 'scale',
    category: 'technical',
    skill: 'JavaScript',
    level: 'junior',
    weight: 3,
  },
  {
    id: 'javascript_async',
    text: 'Qual sua experiência com programação assíncrona em JavaScript?',
    type: 'multiple',
    category: 'technical',
    skill: 'JavaScript',
    level: 'pleno',
    weight: 2,
    options: ['Promises', 'Async/Await', 'Callbacks', 'Observables', 'Nenhuma']
  },

  // PERGUNTAS TÉCNICAS - NODE.JS
  {
    id: 'nodejs_experience',
    text: 'Como você avalia sua experiência com Node.js?',
    type: 'scale',
    category: 'technical',
    skill: 'Node.js',
    level: 'pleno',
    weight: 3,
  },
  {
    id: 'nodejs_frameworks',
    text: 'Quais frameworks Node.js você já utilizou?',
    type: 'multiple',
    category: 'technical',
    skill: 'Node.js',
    level: 'pleno',
    weight: 2,
    options: ['Express', 'Fastify', 'NestJS', 'Koa', 'Hapi', 'Nenhum']
  },

  // PERGUNTAS COMPORTAMENTAIS
  {
    id: 'teamwork',
    text: 'Como você lida com conflitos em equipe?',
    type: 'text',
    category: 'behavioral',
    level: 'junior',
    weight: 2,
  },
  {
    id: 'problem_solving',
    text: 'Descreva como você aborda a resolução de problemas complexos',
    type: 'text',
    category: 'behavioral',
    level: 'pleno',
    weight: 3,
  },
  {
    id: 'leadership',
    text: 'Você tem experiência liderando equipes ou projetos?',
    type: 'boolean',
    category: 'behavioral',
    level: 'senior',
    weight: 2,
  },
  {
    id: 'communication',
    text: 'Como você avalia suas habilidades de comunicação?',
    type: 'scale',
    category: 'behavioral',
    level: 'junior',
    weight: 2,
  },

  // PERGUNTAS CULTURAIS
  {
    id: 'company_values',
    text: 'O que você valoriza mais em uma empresa?',
    type: 'multiple',
    category: 'cultural',
    level: 'junior',
    weight: 2,
    options: ['Crescimento profissional', 'Work-life balance', 'Inovação', 'Estabilidade', 'Reconhecimento', 'Flexibilidade']
  },
  {
    id: 'work_style',
    text: 'Qual seu estilo de trabalho preferido?',
    type: 'multiple',
    category: 'cultural',
    level: 'junior',
    weight: 1,
    options: ['Remoto', 'Presencial', 'Híbrido', 'Flexível']
  },
  {
    id: 'learning',
    text: 'Como você se mantém atualizado com novas tecnologias?',
    type: 'text',
    category: 'cultural',
    level: 'junior',
    weight: 2,
  },

  // PERGUNTAS DE EXPERIÊNCIA
  {
    id: 'years_experience',
    text: 'Quantos anos de experiência você tem na área?',
    type: 'scale',
    category: 'experience',
    level: 'junior',
    weight: 2,
  },
  {
    id: 'project_types',
    text: 'Que tipos de projetos você já trabalhou?',
    type: 'multiple',
    category: 'experience',
    level: 'junior',
    weight: 2,
    options: ['E-commerce', 'SaaS', 'Mobile Apps', 'APIs', 'Dashboards', 'Sites institucionais', 'Sistemas internos']
  },
  {
    id: 'team_size',
    text: 'Qual o tamanho das equipes que você já trabalhou?',
    type: 'multiple',
    category: 'experience',
    level: 'pleno',
    weight: 1,
    options: ['Solo', '2-5 pessoas', '6-10 pessoas', '11-20 pessoas', 'Mais de 20 pessoas']
  },
];

export const generateQuestionsForJob = (job: any): any[] => {
  const questions: any[] = [];
  
  // 1. Perguntas baseadas em habilidades obrigatórias
  job.requiredSkills.forEach((skill: any) => {
    const skillQuestions = questionBank.filter(q => 
      q.skill === skill.name && 
      (q.level === job.level || q.level === 'junior') // Incluir perguntas do nível ou básicas
    );
    
    skillQuestions.forEach(template => {
      questions.push({
        id: `${template.id}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        text: template.text,
        type: template.type,
        category: template.category,
        weight: template.weight * skill.weight, // Multiplicar pelo peso da skill
        options: template.options,
        required: skill.mandatory,
      });
    });
  });

  // 2. Perguntas baseadas em habilidades desejáveis
  job.desiredSkills.forEach((skill: any) => {
    const skillQuestions = questionBank.filter(q => 
      q.skill === skill.name && 
      (q.level === job.level || q.level === 'junior')
    );
    
    skillQuestions.forEach(template => {
      questions.push({
        id: `${template.id}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        text: template.text,
        type: template.type,
        category: template.category,
        weight: template.weight * skill.weight * 0.5, // Peso menor para skills desejáveis
        options: template.options,
        required: false,
      });
    });
  });

  // 3. Perguntas comportamentais baseadas no nível
  const behavioralQuestions = questionBank.filter(q => 
    q.category === 'behavioral' && 
    (q.level === job.level || q.level === 'junior')
  );
  
  // Pegar 3-4 perguntas comportamentais
  behavioralQuestions.slice(0, 4).forEach(template => {
    questions.push({
      id: `${template.id}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      text: template.text,
      type: template.type,
      category: template.category,
      weight: template.weight * (job.weights.behavioral / 10), // Ajustar pelo peso comportamental
      options: template.options,
      required: true,
    });
  });

  // 4. Perguntas culturais
  const culturalQuestions = questionBank.filter(q => q.category === 'cultural');
  
  // Pegar 2-3 perguntas culturais
  culturalQuestions.slice(0, 3).forEach(template => {
    questions.push({
      id: `${template.id}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      text: template.text,
      type: template.type,
      category: template.category,
      weight: template.weight * (job.weights.cultural / 10),
      options: template.options,
      required: false,
    });
  });

  // 5. Perguntas de experiência
  const experienceQuestions = questionBank.filter(q => q.category === 'experience');
  
  // Pegar 2 perguntas de experiência
  experienceQuestions.slice(0, 2).forEach(template => {
    questions.push({
      id: `${template.id}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      text: template.text,
      type: template.type,
      category: template.category,
      weight: template.weight * (job.weights.experience / 10),
      options: template.options,
      required: true,
    });
  });

  return questions;
};
