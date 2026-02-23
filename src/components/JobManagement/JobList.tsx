import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
} from '@mui/material';
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Pause as PauseIcon,
  PlayArrow as PlayIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { Job } from '../../types';
import { JobForm } from './JobForm';

interface JobListProps {
  jobs: Job[];
  onCreateJob: (job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateJob: (id: string, updates: Partial<Job>) => void;
  onDeleteJob: (id: string) => void;
}

export const JobList: React.FC<JobListProps> = ({
  jobs,
  onCreateJob,
  onUpdateJob,
  onDeleteJob,
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | undefined>();
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, job: Job) => {
    setMenuAnchor(event.currentTarget);
    setSelectedJob(job);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedJob(null);
  };

  const handleEdit = () => {
    if (selectedJob) {
      setEditingJob(selectedJob);
      setFormOpen(true);
    }
    handleMenuClose();
  };

  const handleDelete = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const confirmDelete = () => {
    if (selectedJob) {
      onDeleteJob(selectedJob.id);
    }
    setDeleteDialogOpen(false);
    setSelectedJob(null);
  };

  const handleStatusChange = (status: Job['status']) => {
    if (selectedJob) {
      onUpdateJob(selectedJob.id, { status });
    }
    handleMenuClose();
  };

  const handleFormSave = (jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingJob) {
      onUpdateJob(editingJob.id, jobData);
    } else {
      onCreateJob(jobData);
    }
    setFormOpen(false);
    setEditingJob(undefined);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingJob(undefined);
  };

  const getStatusColor = (status: Job['status']) => {
    switch (status) {
      case 'active': return 'success';
      case 'paused': return 'warning';
      case 'closed': return 'error';
      default: return 'default';
    }
  };

  const getStatusLabel = (status: Job['status']) => {
    switch (status) {
      case 'active': return 'Ativa';
      case 'paused': return 'Pausada';
      case 'closed': return 'Fechada';
      default: return status;
    }
  };

  const getLevelColor = (level: Job['level']) => {
    switch (level) {
      case 'junior': return 'info';
      case 'pleno': return 'primary';
      case 'senior': return 'secondary';
      case 'especialista': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          🎯 Gestão de Vagas
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setFormOpen(true)}
          size="large"
        >
          Nova Vaga
        </Button>
      </Box>

      {/* Lista de vagas */}
      {jobs.length === 0 ? (
        <Card sx={{ textAlign: 'center', py: 6 }}>
          <CardContent>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Nenhuma vaga cadastrada
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Crie sua primeira vaga para começar a analisar candidatos
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setFormOpen(true)}
            >
              Criar Primeira Vaga
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {jobs.map((job) => (
            <Card key={job.id} sx={{ width: '100%' }}>
              <CardContent>
                {/* Header do card */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" component="h2" gutterBottom>
                      {job.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {job.department}
                    </Typography>
                  </Box>
                  <IconButton
                    size="small"
                    onClick={(e) => handleMenuOpen(e, job)}
                  >
                    <MoreVertIcon />
                  </IconButton>
                </Box>

                {/* Status e nível */}
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <Chip
                    label={getStatusLabel(job.status)}
                    color={getStatusColor(job.status)}
                    size="small"
                  />
                  <Chip
                    label={job.level.charAt(0).toUpperCase() + job.level.slice(1)}
                    color={getLevelColor(job.level)}
                    variant="outlined"
                    size="small"
                  />
                </Box>

                {/* Descrição */}
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {job.description.length > 100
                    ? `${job.description.substring(0, 100)}...`
                    : job.description
                  }
                </Typography>

                {/* Skills obrigatórias */}
                <Typography variant="subtitle2" gutterBottom>
                  Habilidades Obrigatórias ({job.requiredSkills.length}):
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
                  {job.requiredSkills.slice(0, 5).map((skill, index) => (
                    <Chip
                      key={index}
                      label={skill.name}
                      size="small"
                      variant="outlined"
                      color="primary"
                    />
                  ))}
                  {job.requiredSkills.length > 5 && (
                    <Chip
                      label={`+${job.requiredSkills.length - 5}`}
                      size="small"
                      variant="outlined"
                    />
                  )}
                </Box>

                {/* Perguntas */}
                <Typography variant="body2" color="text.secondary">
                  📝 {job.questions.length} pergunta(s) personalizada(s)
                </Typography>

                {/* Data de criação */}
                <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                  Criada em: {job.createdAt.toLocaleDateString('pt-BR')}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Menu de ações */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEdit}>
          <EditIcon sx={{ mr: 1 }} />
          Editar
        </MenuItem>
        
        {selectedJob?.status === 'active' && (
          <MenuItem onClick={() => handleStatusChange('paused')}>
            <PauseIcon sx={{ mr: 1 }} />
            Pausar
          </MenuItem>
        )}
        
        {selectedJob?.status === 'paused' && (
          <MenuItem onClick={() => handleStatusChange('active')}>
            <PlayIcon sx={{ mr: 1 }} />
            Ativar
          </MenuItem>
        )}
        
        {selectedJob?.status !== 'closed' && (
          <MenuItem onClick={() => handleStatusChange('closed')}>
            <CloseIcon sx={{ mr: 1 }} />
            Fechar
          </MenuItem>
        )}
        
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <DeleteIcon sx={{ mr: 1 }} />
          Excluir
        </MenuItem>
      </Menu>

      {/* Dialog de confirmação de exclusão */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirmar Exclusão</DialogTitle>
        <DialogContent>
          <Typography>
            Tem certeza que deseja excluir a vaga "{selectedJob?.title}"?
            Esta ação não pode ser desfeita.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancelar</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Excluir
          </Button>
        </DialogActions>
      </Dialog>

      {/* Formulário de vaga */}
      <JobForm
        open={formOpen}
        onClose={handleFormClose}
        onSave={handleFormSave}
        job={editingJob}
      />
    </Box>
  );
};
