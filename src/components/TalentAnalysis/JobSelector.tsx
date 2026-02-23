import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Chip,
  Alert,
} from '@mui/material';
import { Job } from '../../types';

interface JobSelectorProps {
  jobs: Job[];
  selectedJobId: string | null;
  onJobSelect: (jobId: string) => void;
}

export const JobSelector: React.FC<JobSelectorProps> = ({
  jobs,
  selectedJobId,
  onJobSelect,
}) => {
  const activeJobs = jobs.filter(job => job.status === 'active');
  const selectedJob = jobs.find(job => job.id === selectedJobId);

  if (activeJobs.length === 0) {
    return (
      <Card>
        <CardContent>
          <Alert severity="warning">
            <Typography variant="h6" gutterBottom>
              Nenhuma vaga ativa encontrada
            </Typography>
            <Typography variant="body2">
              Para analisar candidatos, você precisa ter pelo menos uma vaga ativa.
              Vá para "Gestão de Vagas" e crie ou ative uma vaga.
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary">
          🎯 Selecionar Vaga para Análise
        </Typography>
        
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Escolha uma vaga</InputLabel>
          <Select
            value={selectedJobId || ''}
            onChange={(e) => onJobSelect(e.target.value)}
            label="Escolha uma vaga"
          >
            {activeJobs.map((job) => (
              <MenuItem key={job.id} value={job.id}>
                <Box>
                  <Typography variant="body1" fontWeight="bold">
                    {job.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {job.department} • {job.level}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {selectedJob && (
          <Box>
            <Typography variant="subtitle1" gutterBottom>
              Detalhes da Vaga Selecionada:
            </Typography>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>Descrição:</strong>
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {selectedJob.description}
              </Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>Habilidades Obrigatórias ({selectedJob.requiredSkills.length}):</strong>
              </Typography>
              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
                {selectedJob.requiredSkills.map((skill, index) => (
                  <Chip
                    key={index}
                    label={`${skill.name} (${skill.level})`}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                ))}
              </Box>
            </Box>

            {selectedJob.desiredSkills.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>Habilidades Desejáveis ({selectedJob.desiredSkills.length}):</strong>
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
                  {selectedJob.desiredSkills.map((skill, index) => (
                    <Chip
                      key={index}
                      label={`${skill.name} (${skill.level})`}
                      size="small"
                      color="secondary"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Box>
            )}

            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>Pesos da Avaliação:</strong>
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip label={`Técnico: ${selectedJob.weights.technical}%`} size="small" />
                <Chip label={`Comportamental: ${selectedJob.weights.behavioral}%`} size="small" />
                <Chip label={`Cultural: ${selectedJob.weights.cultural}%`} size="small" />
                <Chip label={`Experiência: ${selectedJob.weights.experience}%`} size="small" />
              </Box>
            </Box>

            <Typography variant="body2" color="text.secondary">
              📝 <strong>{selectedJob.questions.length}</strong> pergunta(s) personalizada(s) configurada(s)
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};
