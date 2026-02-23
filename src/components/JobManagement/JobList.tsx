import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Grid,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Work as WorkIcon,
} from '@mui/icons-material';
import { Job } from '../../types';
import { JobForm } from './JobForm';

interface JobListProps {
  jobs: Job[];
  onCreateJob: (jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateJob: (id: string, jobData: Partial<Job>) => void;
  onDeleteJob: (id: string) => void;
}

export const JobList: React.FC<JobListProps> = ({
  jobs,
  onCreateJob,
  onUpdateJob,
  onDeleteJob,
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);

  const handleCreateJob = (jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => {
    onCreateJob(jobData);
    setFormOpen(false);
  };

  const handleUpdateJob = (jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingJob) {
      onUpdateJob(editingJob.id, jobData);
      setEditingJob(null);
      setFormOpen(false);
    }
  };

  const handleEditClick = (job: Job) => {
    setEditingJob(job);
    setFormOpen(true);
  };

  const handleDeleteClick = (job: Job) => {
    setJobToDelete(job);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (jobToDelete) {
      console.log('Excluindo vaga:', jobToDelete.id); // Debug
      onDeleteJob(jobToDelete.id);
      setJobToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const cancelDelete = () => {
    setJobToDelete(null);
    setDeleteDialogOpen(false);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingJob(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'paused':
        return 'warning';
      case 'closed':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Ativa';
      case 'paused':
        return 'Pausada';
      case 'closed':
        return 'Fechada';
      default:
        return status;
    }
  };

  const getLevelLabel = (level: string) => {
    switch (level) {
      case 'junior':
        return 'Júnior';
      case 'pleno':
        return 'Pleno';
      case 'senior':
        return 'Sênior';
      case 'especialista':
        return 'Especialista';
      default:
        return level;
    }
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ color: '#000000', fontWeight: 'bold' }}>
          🎯 Gestão de Vagas
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setFormOpen(true)}
          sx={{
            bgcolor: '#1976d2',
            color: '#ffffff',
            '&:hover': { bgcolor: '#1565c0' }
          }}
        >
          Nova Vaga
        </Button>
      </Box>

      {/* Lista de vagas */}
      {jobs.length === 0 ? (
        <Card sx={{ bgcolor: '#ffffff', border: '1px solid #e0e0e0' }}>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <WorkIcon sx={{ fontSize: 64, color: '#bdbdbd', mb: 2 }} />
            <Typography variant="h6" sx={{ color: '#757575', mb: 2 }}>
              Nenhuma vaga cadastrada
            </Typography>
            <Typography variant="body2" sx={{ color: '#757575', mb: 3 }}>
              Crie sua primeira vaga para começar a analisar candidatos
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setFormOpen(true)}
              sx={{
                bgcolor: '#1976d2',
                color: '#ffffff',
                '&:hover': { bgcolor: '#1565c0' }
              }}
            >
              Criar Primeira Vaga
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {jobs.map((job) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={job.id}>
              <Card sx={{ 
                bgcolor: '#ffffff', 
                border: '1px solid #e0e0e0',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  {/* Header do card */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ color: '#000000', fontWeight: 'bold', mb: 1 }}>
                        {job.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#757575' }}>
                        {job.department}
                      </Typography>
                    </Box>
                    <Box>
                      <IconButton 
                        size="small" 
                        onClick={() => handleEditClick(job)}
                        sx={{ color: '#1976d2' }}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton 
                        size="small" 
                        onClick={() => handleDeleteClick(job)}
                        sx={{ color: '#d32f2f' }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  {/* Status e nível */}
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <Chip
                      label={getStatusLabel(job.status)}
                      color={getStatusColor(job.status) as any}
                      size="small"
                    />
                    <Chip
                      label={getLevelLabel(job.level)}
                      color="primary"
                      variant="outlined"
                      size="small"
                    />
                  </Box>

                  {/* Descrição */}
                  <Typography variant="body2" sx={{ color: '#424242', mb: 2 }}>
                    {job.description}
                  </Typography>

                  {/* Habilidades */}
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ color: '#757575', display: 'block', mb: 1 }}>
                      Habilidades obrigatórias: {job.requiredSkills.length}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#757575', display: 'block' }}>
                      Habilidades desejáveis: {job.desiredSkills.length}
                    </Typography>
                  </Box>

                  {/* Data de criação */}
                  <Typography variant="caption" sx={{ color: '#9e9e9e' }}>
                    Criada em: {job.createdAt.toLocaleDateString('pt-BR')}
                  </Typography>

                  {/* Perguntas geradas */}
                  <Box sx={{ mb: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                    <Typography variant="caption" sx={{ color: '#757575', display: 'block', mb: 1, fontWeight: 'bold' }}>
                      📋 Perguntas Automáticas:
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#1976d2', display: 'block' }}>
                      {job.questions.length} perguntas geradas automaticamente
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#757575', display: 'block' }}>
                      Técnicas: {job.questions.filter(q => q.category === 'technical').length} | 
                      Comportamentais: {job.questions.filter(q => q.category === 'behavioral').length} | 
                      Culturais: {job.questions.filter(q => q.category === 'cultural').length}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Dialog de confirmação de exclusão */}
      <Dialog
        open={deleteDialogOpen}
        onClose={cancelDelete}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ color: '#000000' }}>
          Confirmar Exclusão
        </DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            Esta ação não pode ser desfeita!
          </Alert>
          <Typography sx={{ color: '#000000' }}>
            Tem certeza que deseja excluir a vaga <strong>"{jobToDelete?.title}"</strong>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={cancelDelete}>
            Cancelar
          </Button>
          <Button 
            onClick={confirmDelete} 
            color="error" 
            variant="contained"
            startIcon={<DeleteIcon />}
          >
            Excluir
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog do formulário */}
      <JobForm
        open={formOpen}
        onClose={handleCloseForm}
        onSave={editingJob ? handleUpdateJob : handleCreateJob}
        job={editingJob || undefined}
      />
    </Box>
  );
};
