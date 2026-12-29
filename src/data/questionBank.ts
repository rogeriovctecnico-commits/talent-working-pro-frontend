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

export const generateQuestionsForJob = (
  job: {
    title: string;
    level: string;
    description: string;
    requiredSkills: Array<{
      name: string;
      level: string;
      mandatory: boolean;
      weight: number;
    }>;
    desiredSkills: Array<{
      name: string;
      level: string;
      mandatory: boolean;
      weight: number;
    }>;
    weights: {
      technical: number;
      behavioral: number;
      cultural: number;
      experience: number;
    };
  }
): import('../types').Question[] => {
  const questions: import('../types').Question[] = [];
  const usedIds = new Set<string>();
  const usedTexts = new Set<string>();

  const normalize = (value: string) =>
    value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');

  const addQuestion = (
    text: string,
    category: import('../types').Question['category'],
    weight: number,
    type: import('../types').Question['type'] = 'text',
    options?: string[],
    idBase = 'auto'
  ) => {
    const normalizedText = normalize(text);

    if (!text.trim() || usedTexts.has(normalizedText)) return;

    usedTexts.add(normalizedText);

    const id = `${idBase}_${questions.length + 1}`;
    usedIds.add(id);

    questions.push({
      id,
      text,
      type,
      category,
      weight: Math.max(1, Math.round(weight)),
      options,
    });
  };

  // 1. Perguntas técnicas diretamente relacionadas às habilidades.
  const allSkills = [
    ...job.requiredSkills.map(skill => ({ ...skill, mandatory: true })),
    ...job.desiredSkills.map(skill => ({ ...skill, mandatory: false })),
  ];

  const processedSkills = new Set<string>();

  allSkills.forEach(skill => {
    const skillName = skill.name.trim();
    const normalizedSkill = normalize(skillName);

    if (!normalizedSkill || processedSkills.has(normalizedSkill)) return;
    processedSkills.add(normalizedSkill);

    const matchingTemplates = questionBank.filter(template =>
      template.category === 'technical' &&
      template.skill &&
      normalize(template.skill) === normalizedSkill
    );

    const compatibleTemplates = matchingTemplates.filter(template =>
      template.level === job.level || template.level === 'junior'
    );

    const selectedTemplate =
      compatibleTemplates[0] || matchingTemplates[0];

    const skillWeight =
      skill.weight * (skill.mandatory ? 1 : 0.5);

    if (selectedTemplate) {
      addQuestion(
        selectedTemplate.text,
        'technical',
        selectedTemplate.weight * skillWeight,
        selectedTemplate.type,
        selectedTemplate.options,
        `auto_skill_${normalizedSkill}`
      );
    } else {
      const levelDescription = skill.level || 'não especificado';

      addQuestion(
        `Explique como você utiliza ${skillName} em projetos profissionais. Apresente um exemplo prático, os principais desafios enfrentados e como você resolveu esses desafios. Qual é seu nível de domínio em ${skillName} (${levelDescription})?`,
        'technical',
        3 * skillWeight,
        'text',
        undefined,
        `auto_skill_${normalizedSkill}`
      );
    }
  });

  // 2. Perguntas situacionais extraídas da descrição da vaga.
  const descriptionSentences = (job.description || '')
    .replace(/\r/g, '\n')
    .split(/[\n.!?;]+/)
    .map(sentence => sentence.replace(/^[-•*\s]+/, '').trim())
    .filter(sentence => sentence.length >= 35)
    .filter(sentence => !/^(requisitos|desej[aá]vel|obrigat[oó]rio|responsabilidades)\s*:?\s*$/i.test(sentence));

  const selectedResponsibilities = descriptionSentences.slice(0, 2);

  selectedResponsibilities.forEach((responsibility, index) => {
    addQuestion(
      `Considerando esta exigência da vaga de ${job.title}: "${responsibility}". Descreva como você executaria essa atividade na prática, quais etapas seguiria e como avaliaria a qualidade do resultado.`,
      'technical',
      3,
      'text',
      undefined,
      `auto_responsibility_${index + 1}`
    );
  });

  // 3. Perguntas comportamentais adequadas ao nível da vaga.
  const behavioralTemplates = questionBank.filter(template =>
    template.category === 'behavioral' &&
    (template.level === job.level || template.level === 'junior')
  );

  const behavioralLimit = job.level === 'junior' ? 2 : 3;

  behavioralTemplates.slice(0, behavioralLimit).forEach(template => {
    addQuestion(
      template.text,
      'behavioral',
      template.weight * (job.weights.behavioral / 30),
      template.type,
      template.options,
      `auto_behavioral_${template.id}`
    );
  });

  // 4. Uma pergunta sobre experiência profissional.
  const experienceTemplate = questionBank.find(template =>
    template.category === 'experience' &&
    (template.level === job.level || template.level === 'junior')
  );

  if (experienceTemplate) {
    addQuestion(
      experienceTemplate.text,
      'experience',
      experienceTemplate.weight * (job.weights.experience / 10),
      experienceTemplate.type,
      experienceTemplate.options,
      `auto_experience_${experienceTemplate.id}`
    );
  }

  // 5. Uma pergunta cultural complementar.
  const culturalTemplate = questionBank.find(template =>
    template.category === 'cultural'
  );

  if (culturalTemplate) {
    addQuestion(
      culturalTemplate.text,
      'cultural',
      culturalTemplate.weight * (job.weights.cultural / 20),
      culturalTemplate.type,
      culturalTemplate.options,
      `auto_cultural_${culturalTemplate.id}`
    );
  }

  return questions;
};
