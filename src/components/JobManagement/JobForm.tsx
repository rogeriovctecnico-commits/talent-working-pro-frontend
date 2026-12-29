import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Box,
  Typography,
  IconButton,
  Divider,
  Stack,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { Job, Skill, Question } from '../../types';
import { generateQuestionsForJob } from '../../data/questionBank';

interface JobFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => void;
  job?: Job;
}

export const JobForm: React.FC<JobFormProps> = ({ open, onClose, onSave, job }) => {
  const [formData, setFormData] = useState({
    title: job?.title || '',
    department: job?.department || '',
    level: job?.level || 'pleno' as const,
    description: job?.description || '',
    requiredSkills: job?.requiredSkills || [] as Skill[],
    desiredSkills: job?.desiredSkills || [] as Skill[],
    questions: job?.questions || [] as Question[],
    weights: job?.weights || {
      technical: 40,
      behavioral: 30,
      cultural: 20,
      experience: 10,
    },
    status: job?.status || 'active' as const,
  });

  useEffect(() => {
    if (!open) return;

    setFormData({
      title: job?.title || '',
      department: job?.department || '',
      level: job?.level || 'pleno',
      description: job?.description || '',
      requiredSkills: job?.requiredSkills || [],
      desiredSkills: job?.desiredSkills || [],
      questions: job?.questions || [],
      weights: job?.weights || {
        technical: 40,
        behavioral: 30,
        cultural: 20,
        experience: 10,
      },
      status: job?.status || 'active',
    });

    setNewSkill({
      name: '',
      level: 'intermediário',
      mandatory: true,
      weight: 1,
    });

    setNewQuestion({
      text: '',
      type: 'multiple',
      weight: 1,
      category: 'technical',
      options: [''],
    });
  }, [open, job]);

  const [newSkill, setNewSkill] = useState({ 
    name: '', 
    level: 'intermediário' as const, 
    mandatory: true, 
    weight: 1 
  });

  const [newQuestion, setNewQuestion] = useState({ 
    text: '', 
    type: 'multiple' as const, 
    weight: 1, 
    category: 'technical' as const,
    options: ['']
  });

  const generateJobQuestions = () => {
    const generatedQuestions = generateQuestionsForJob({
      title: formData.title,
      level: formData.level,
      description: formData.description,
      requiredSkills: formData.requiredSkills,
      desiredSkills: formData.desiredSkills,
      weights: formData.weights,
    });

    const manualQuestions = formData.questions.filter(
      question => !question.id.includes('_')
    );

    setFormData(prev => ({
      ...prev,
      questions: [...manualQuestions, ...generatedQuestions],
    }));
  };

  const handleSave = () => {
    // Validar se a soma dos pesos é 100%
    const totalWeight = Object.values(formData.weights).reduce((sum, weight) => sum + weight, 0);
    if (totalWeight !== 100) {
      alert('A soma dos pesos deve ser igual a 100%');
      return;
    }

    onSave(formData);
    onClose();
  };

  const addSkill = (type: 'required' | 'desired') => {
    if (!newSkill.name.trim()) return;
    
    const skill: Skill = {
      ...newSkill,
      mandatory: type === 'required',
    };

    if (type === 'required') {
      setFormData(prev => ({
        ...prev,
        requiredSkills: [...prev.requiredSkills, skill]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        desiredSkills: [...prev.desiredSkills, skill]
      }));
    }

    setNewSkill({ name: '', level: 'intermediário', mandatory: true, weight: 1 });
  };

  const removeSkill = (index: number, type: 'required' | 'desired') => {
    if (type === 'required') {
      setFormData(prev => ({
        ...prev,
        requiredSkills: prev.requiredSkills.filter((_, i) => i !== index)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        desiredSkills: prev.desiredSkills.filter((_, i) => i !== index)
      }));
    }
  };

  const addQuestion = () => {
    if (!newQuestion.text.trim()) return;

    const question: Question = {
      id: Date.now().toString(),
      text: newQuestion.text,
      type: newQuestion.type,
      weight: newQuestion.weight,
      category: newQuestion.category,
      options: newQuestion.type === 'multiple' ? newQuestion.options.filter(opt => opt.trim()) : undefined,
    };

    setFormData(prev => ({
      ...prev,
      questions: [...prev.questions, question]
    }));

    setNewQuestion({ 
      text: '', 
      type: 'multiple', 
      weight: 1, 
      category: 'technical',
      options: ['']
    });
  };

  const removeQuestion = (index: number) => {
    setFormData(prev => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index)
    }));
  };

  const addQuestionOption = () => {
    setNewQuestion(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const updateQuestionOption = (index: number, value: string) => {
    setNewQuestion(prev => ({
      ...prev,
      options: prev.options.map((opt, i) => i === index ? value : opt)
    }));
  };

  const removeQuestionOption = (index: number) => {
    setNewQuestion(prev => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index)
    }));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>{job ? 'Editar Vaga' : 'Nova Vaga'}</DialogTitle>
      <DialogContent>
        <Stack spacing={3} sx={{ mt: 1 }}>
          {/* Informações Básicas */}
          <Box>
            <Typography variant="h6" gutterBottom color="primary">
              📋 Informações Básicas
            </Typography>
            
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <TextField
                  label="Título da Vaga"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  required
                  sx={{ flex: 1, minWidth: 250 }}
                />
                <TextField
                  label="Departamento"
                  value={formData.department}
                  onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                  required
                  sx={{ flex: 1, minWidth: 250 }}
                />
              </Box>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <FormControl sx={{ flex: 1, minWidth: 200 }}>
                  <InputLabel>Nível</InputLabel>
                  <Select
                    value={formData.level}
                    onChange={(e) => setFormData(prev => ({ ...prev, level: e.target.value as any }))}
                  >
                    <MenuItem value="junior">Júnior</MenuItem>
                    <MenuItem value="pleno">Pleno</MenuItem>
                    <MenuItem value="senior">Sênior</MenuItem>
                    <MenuItem value="especialista">Especialista</MenuItem>
                  </Select>
                </FormControl>

                <FormControl sx={{ flex: 1, minWidth: 200 }}>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as any }))}
                  >
                    <MenuItem value="active">Ativa</MenuItem>
                    <MenuItem value="paused">Pausada</MenuItem>
                    <MenuItem value="closed">Fechada</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Descrição da Vaga"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              />
            </Stack>
          </Box>

          <Divider />

          {/* Skills Obrigatórias */}
          <Box>
            <Typography variant="h6" gutterBottom color="primary">
              🎯 Habilidades Obrigatórias
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
              {formData.requiredSkills.map((skill, index) => (
                <Chip
                  key={index}
                  label={`${skill.name} (${skill.level})`}
                  onDelete={() => removeSkill(index, 'required')}
                  color="primary"
                />
              ))}
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
              <TextField
                size="small"
                label="Nova habilidade"
                value={newSkill.name}
                onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                sx={{ minWidth: 200 }}
              />
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Nível</InputLabel>
                <Select
                  value={newSkill.level}
                  onChange={(e) => setNewSkill(prev => ({ ...prev, level: e.target.value as any }))}
                >
                  <MenuItem value="básico">Básico</MenuItem>
                  <MenuItem value="intermediário">Intermediário</MenuItem>
                  <MenuItem value="avançado">Avançado</MenuItem>
                </Select>
              </FormControl>
              <IconButton onClick={() => addSkill('required')} color="primary">
                <AddIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Skills Desejáveis */}
          <Box>
            <Typography variant="h6" gutterBottom color="secondary">
              ⭐ Habilidades Desejáveis
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
              {formData.desiredSkills.map((skill, index) => (
                <Chip
                  key={index}
                  label={`${skill.name} (${skill.level})`}
                  onDelete={() => removeSkill(index, 'desired')}
                  color="secondary"
                  variant="outlined"
                />
              ))}
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
              <TextField
                size="small"
                label="Nova habilidade"
                value={newSkill.name}
                onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                sx={{ minWidth: 200 }}
              />
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Nível</InputLabel>
                <Select
                  value={newSkill.level}
                  onChange={(e) => setNewSkill(prev => ({ ...prev, level: e.target.value as any }))}
                >
                  <MenuItem value="básico">Básico</MenuItem>
                  <MenuItem value="intermediário">Intermediário</MenuItem>
                  <MenuItem value="avançado">Avançado</MenuItem>
                </Select>
              </FormControl>
              <IconButton onClick={() => addSkill('desired')} color="secondary">
                <AddIcon />
              </IconButton>
            </Box>
          </Box>

          <Divider />

          {/* Pesos */}
          <Box>
            <Typography variant="h6" gutterBottom color="primary">
              ⚖️ Pesos da Avaliação (%)
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              A soma deve ser igual a 100%
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <TextField
                type="number"
                label="Técnico"
                value={formData.weights.technical}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  weights: { ...prev.weights, technical: Number(e.target.value) }
                }))}
                InputProps={{ inputProps: { min: 0, max: 100 } }}
                sx={{ flex: 1, minWidth: 120 }}
              />
              <TextField
                type="number"
                label="Comportamental"
                value={formData.weights.behavioral}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  weights: { ...prev.weights, behavioral: Number(e.target.value) }
                }))}
                InputProps={{ inputProps: { min: 0, max: 100 } }}
                sx={{ flex: 1, minWidth: 120 }}
              />
              <TextField
                type="number"
                label="Cultural"
                value={formData.weights.cultural}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  weights: { ...prev.weights, cultural: Number(e.target.value) }
                }))}
                InputProps={{ inputProps: { min: 0, max: 100 } }}
                sx={{ flex: 1, minWidth: 120 }}
              />
              <TextField
                type="number"
                label="Experiência"
                value={formData.weights.experience}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  weights: { ...prev.weights, experience: Number(e.target.value) }
                }))}
                InputProps={{ inputProps: { min: 0, max: 100 } }}
                sx={{ flex: 1, minWidth: 120 }}
              />
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Total: {Object.values(formData.weights).reduce((sum, weight) => sum + weight, 0)}%
            </Typography>
          </Box>

          <Divider />

          {/* Geração automática e prévia das perguntas */}
          <Box sx={{ p: 2, border: '1px solid', borderColor: 'primary.light', borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom color="primary">
              Geração automática de perguntas
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              As perguntas são elaboradas com base no título, nível, descrição,
              habilidades e pesos definidos para a vaga. Você pode revisar a
              prévia antes de salvar.
            </Typography>
            <Button
              variant="contained"
              onClick={generateJobQuestions}
              disabled={!formData.title.trim()}
            >
              Gerar / atualizar perguntas automáticas
            </Button>

            {formData.questions.some(question => question.id.includes('_')) && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Prévia das perguntas automáticas (
                  {formData.questions.filter(question => question.id.includes('_')).length})
                </Typography>
                {formData.questions
                  .filter(question => question.id.includes('_'))
                  .map((question, index) => (
                    <Box
                      key={question.id}
                      sx={{ mb: 1.5, p: 1.5, bgcolor: 'grey.50', borderRadius: 1 }}
                    >
                      <Typography variant="body2" fontWeight="bold">
                        {index + 1}. {question.text}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Categoria: {question.category} | Tipo: {question.type} | Peso: {question.weight}
                      </Typography>
                      {question.options && (
                        <Typography variant="caption" display="block" color="text.secondary">
                          Opções: {question.options.join(', ')}
                        </Typography>
                      )}
                    </Box>
                  ))}
              </Box>
            )}
          </Box>

          <Divider />

          {/* Perguntas Personalizadas */}
          <Box>
            <Typography variant="h6" gutterBottom color="primary">
              ❓ Perguntas Personalizadas
            </Typography>
            
            {/* Lista de perguntas existentes */}
            {formData.questions.map((question, index) => (
              <Box key={question.id} sx={{ mb: 2, p: 2, border: '1px solid #ddd', borderRadius: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" fontWeight="bold">
                      {question.text}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Tipo: {question.type} | Categoria: {question.category} | Peso: {question.weight}
                    </Typography>
                    {question.options && (
                      <Typography variant="body2" color="text.secondary">
                        Opções: {question.options.join(', ')}
                      </Typography>
                    )}
                  </Box>
                  <IconButton onClick={() => removeQuestion(index)} color="error" size="small">
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Box>
            ))}

            {/* Formulário para nova pergunta */}
            <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                Adicionar Nova Pergunta
              </Typography>
              
              <Stack spacing={2}>
                <TextField
                  fullWidth
                  label="Texto da pergunta"
                  value={newQuestion.text}
                  onChange={(e) => setNewQuestion(prev => ({ ...prev, text: e.target.value }))}
                  multiline
                  rows={2}
                />

                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <FormControl size="small" sx={{ flex: 1, minWidth: 150 }}>
                    <InputLabel>Tipo</InputLabel>
                    <Select
                      value={newQuestion.type}
                      onChange={(e) => setNewQuestion(prev => ({ ...prev, type: e.target.value as any }))}
                    >
                      <MenuItem value="multiple">Múltipla escolha</MenuItem>
                      <MenuItem value="scale">Escala (1-5)</MenuItem>
                      <MenuItem value="text">Texto livre</MenuItem>
                      <MenuItem value="boolean">Sim/Não</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl size="small" sx={{ flex: 1, minWidth: 150 }}>
                    <InputLabel>Categoria</InputLabel>
                    <Select
                      value={newQuestion.category}
                      onChange={(e) => setNewQuestion(prev => ({ ...prev, category: e.target.value as any }))}
                    >
                      <MenuItem value="technical">Técnica</MenuItem>
                      <MenuItem value="behavioral">Comportamental</MenuItem>
                      <MenuItem value="cultural">Cultural</MenuItem>
                      <MenuItem value="experience">Experiência</MenuItem>
                    </Select>
                  </FormControl>

                  <TextField
                    size="small"
                    type="number"
                    label="Peso"
                    value={newQuestion.weight}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, weight: Number(e.target.value) }))}
                    InputProps={{ inputProps: { min: 1, max: 10 } }}
                    sx={{ flex: 1, minWidth: 100 }}
                  />

                  <Button
                    variant="outlined"
                    onClick={addQuestion}
                    startIcon={<AddIcon />}
                    disabled={!newQuestion.text.trim()}
                    sx={{ flex: 1, minWidth: 120 }}
                  >
                    Adicionar
                  </Button>
                </Box>

                {/* Opções para múltipla escolha */}
                {newQuestion.type === 'multiple' && (
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      Opções de resposta:
                    </Typography>
                    {newQuestion.options.map((option, index) => (
                      <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'center' }}>
                        <TextField
                          size="small"
                          label={`Opção ${index + 1}`}
                          value={option}
                          onChange={(e) => updateQuestionOption(index, e.target.value)}
                          sx={{ flex: 1 }}
                        />
                        {newQuestion.options.length > 1 && (
                          <IconButton 
                            size="small" 
                            onClick={() => removeQuestionOption(index)}
                            color="error"
                          >
                            <DeleteIcon />
                          </IconButton>
                        )}
                      </Box>
                    ))}
                    <Button
                      size="small"
                      onClick={addQuestionOption}
                      startIcon={<AddIcon />}
                    >
                      Adicionar Opção
                    </Button>
                  </Box>
                )}
              </Stack>
            </Box>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSave} variant="contained">
          {job ? 'Atualizar' : 'Criar'} Vaga
        </Button>
      </DialogActions>
    </Dialog>
  );
};
