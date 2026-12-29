import React, { useEffect, useState } from 'react';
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
  CircularProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Work as WorkIcon,
  Business as BusinessIcon,
  Phone as PhoneIcon,
  Language as LanguageIcon,
  Badge as BadgeIcon,
  CheckCircleOutline as ActiveIcon,
  PauseCircleOutline as PausedIcon,
} from '@mui/icons-material';
import { Job } from '../../types';
import { api, CompanyDashboardDTO } from '../../services/api';
import { JobForm } from './JobForm';

interface JobListProps {
  jobs: Job[];
  onCreateJob: (jobData: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateJob: (id: string, jobData: Partial<Job>) => void;
  onCloseJob: (id: string) => void;
}

export const JobList: React.FC<JobListProps> = ({
  jobs,
  onCreateJob,
  onUpdateJob,
  onCloseJob,
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);
  const [selectedJobId, setSelectedJobId] = useState('');

  const [company, setCompany] = useState<CompanyDashboardDTO | null>(null);
  const [companyLoading, setCompanyLoading] = useState(true);
  const [companyError, setCompanyError] = useState('');

  useEffect(() => {
    let mounted = true;

    api.getCompanyDashboard()
      .then((data) => {
        if (mounted) {
          setCompany(data);
          setCompanyError('');
        }
      })
      .catch((error) => {
        if (mounted) {
          setCompanyError(
            error instanceof Error
              ? error.message
              : 'Não foi possível carregar os dados da empresa.'
          );
        }
      })
      .finally(() => {
        if (mounted) setCompanyLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!jobs.some((job) => job.id === selectedJobId)) {
      setSelectedJobId(jobs[0]?.id ?? '');
    }
  }, [jobs, selectedJobId]);

  const selectedJob = jobs.find((job) => job.id === selectedJobId);

  const formatCnpj = (value: string | null) => {
    if (!value) return '';
    const digits = value.replace(/\\D/g, '');
    if (digits.length !== 14) return value;
    return digits.replace(
      /^(\\d{2})(\\d{3})(\\d{3})(\\d{4})(\\d{2})$/,
      '$1.$2.$3/$4-$5'
    );
  };

  const formatPhone = (value: string | null) => {
    if (!value) return '';
    const digits = value.replace(/\\D/g, '');
    if (digits.length === 11) {
      return digits.replace(/^(\\d{2})(\\d{5})(\\d{4})$/, '($1) $2-$3');
    }
    if (digits.length === 10) {
      return digits.replace(/^(\\d{2})(\\d{4})(\\d{4})$/, '($1) $2-$3');
    }
    return value;
  };

  const websiteUrl = company?.website
    ? (
        company.website.startsWith('http://') ||
        company.website.startsWith('https://')
          ? company.website
          : `https://${company.website}`
      )
    : '';


  const handleNewClick = () => {
    setEditingJob(null);
    setFormOpen(true);
  };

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
      console.log('Encerrando vaga:', jobToDelete.id);
      onCloseJob(jobToDelete.id);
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
      {/* Identificação empresarial */}
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          overflow: 'hidden',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 4px 18px rgba(25, 118, 210, 0.08)',
        }}
      >
        <Box
          sx={{
            px: { xs: 2, md: 3 },
            py: 2.5,
            background: 'linear-gradient(115deg, #123b66 0%, #1976d2 65%, #42a5f5 100%)',
            color: '#ffffff',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 54,
                height: 54,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'rgba(255,255,255,0.16)',
                border: '1px solid rgba(255,255,255,0.28)',
                flexShrink: 0,
              }}
            >
              <BusinessIcon sx={{ fontSize: 32 }} />
            </Box>
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography
                variant="overline"
                sx={{ color: 'rgba(255,255,255,0.8)', letterSpacing: 1.5, lineHeight: 1.5 }}
              >
                AMBIENTE EMPRESARIAL
              </Typography>
              {companyLoading ? (
                <CircularProgress size={23} sx={{ color: '#ffffff', mt: 0.5 }} />
              ) : (
                <Typography
                  variant="h5"
                  component="h1"
                  sx={{ color: '#ffffff', fontWeight: 700, lineHeight: 1.25 }}
                >
                  {company?.name || 'Empresa não identificada'}
                </Typography>
              )}
            </Box>
            {company && (
              <Chip
                label={company.is_active ? 'Empresa ativa' : 'Empresa inativa'}
                size="small"
                sx={{
                  color: '#ffffff',
                  bgcolor: company.is_active ? 'rgba(46,125,50,0.9)' : 'rgba(211,47,47,0.9)',
                  fontWeight: 700,
                  display: { xs: 'none', sm: 'flex' },
                }}
              />
            )}
          </Box>
        </Box>

        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          {companyError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              Não foi possível carregar a identificação empresarial: {companyError}
            </Alert>
          )}

          {companyLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
              <CircularProgress size={28} />
            </Box>
          ) : company ? (
            <>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                {company.cnpj && (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                      <BadgeIcon color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          CNPJ
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {formatCnpj(company.cnpj)}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}
                {company.phone && (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                      <PhoneIcon color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Telefone
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {formatPhone(company.phone)}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}
                {company.website && (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                      <LanguageIcon color="action" />
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="caption" color="text.secondary">
                          Site
                        </Typography>
                        <Typography
                          component="a"
                          href={websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="body2"
                          fontWeight={600}
                          sx={{
                            display: 'block',
                            color: 'primary.main',
                            overflowWrap: 'anywhere',
                            textDecoration: 'none',
                            '&:hover': { textDecoration: 'underline' },
                          }}
                        >
                          {company.website}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}
              </Grid>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <WorkIcon color="primary" fontSize="small" />
                      <Typography variant="body2" color="text.secondary">
                        Total de vagas
                      </Typography>
                    </Box>
                    <Typography variant="h4" fontWeight={700}>
                      {company.total_jobs}
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'success.50' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <ActiveIcon color="success" fontSize="small" />
                      <Typography variant="body2" color="text.secondary">
                        Vagas ativas
                      </Typography>
                    </Box>
                    <Typography variant="h4" fontWeight={700} color="success.dark">
                      {company.active_jobs}
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'warning.50' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <PausedIcon color="warning" fontSize="small" />
                      <Typography variant="body2" color="text.secondary">
                        Vagas pausadas
                      </Typography>
                    </Box>
                    <Typography variant="h4" fontWeight={700} color="warning.dark">
                      {company.paused_jobs}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </>
          ) : !companyError ? (
            <Alert severity="warning">
              Os dados cadastrais da empresa não estão disponíveis.
            </Alert>
          ) : null}
        </CardContent>
      </Card>

      {/* Cabeçalho premium da gestão de vagas */}
      <Box
        sx={{
          mb: 3,
          p: { xs: 2, md: 3 },
          borderRadius: 3,
          background: 'linear-gradient(125deg, #102a43 0%, #173f65 55%, #1769aa 100%)',
          boxShadow: '0 8px 24px rgba(16, 42, 67, 0.18)',
          color: '#ffffff',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', lg: 'center' },
            flexDirection: { xs: 'column', lg: 'row' },
            gap: 3,
          }}
        >
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.8 }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'rgba(255,255,255,0.14)',
                }}
              >
                <WorkIcon sx={{ fontSize: 26, color: '#ffffff' }} />
              </Box>
              <Typography
                variant="h4"
                component="h1"
                sx={{ fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px' }}
              >
                Gestão de Vagas
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{ color: 'rgba(255,255,255,0.78)', ml: { xs: 0, sm: 7.5 } }}
            >
              Gerencie oportunidades, acompanhe os status e organize seus processos seletivos.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 1.5,
              width: { xs: '100%', lg: 'auto' },
              p: 1.5,
              borderRadius: 2.5,
              bgcolor: 'rgba(255,255,255,0.10)',
              border: '1px solid rgba(255,255,255,0.16)',
            }}
          >
            <Box sx={{ flex: '1 1 220px', minWidth: { xs: '100%', sm: 220 } }}>
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  mb: 0.7,
                  color: 'rgba(255,255,255,0.82)',
                  fontWeight: 700,
                  letterSpacing: 0.5,
                }}
              >
                VAGA SELECIONADA
              </Typography>

              <Box
                component="select"
                value={selectedJobId}
                onChange={(event) => setSelectedJobId(event.target.value)}
                disabled={jobs.length === 0}
                aria-label="Selecionar vaga para alterar o status"
                sx={{
                  width: '100%',
                  height: 48,
                  px: 1.5,
                  borderRadius: 1.5,
                  border: '1px solid rgba(255,255,255,0.35)',
                  bgcolor: '#ffffff',
                  color: '#17324d',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  outline: 'none',
                  cursor: 'pointer',
                  '&:focus': { borderColor: '#90caf9' },
                }}
              >
                {jobs.length === 0 && (
                  <option value="">Nenhuma vaga cadastrada</option>
                )}
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title} — {getStatusLabel(job.status)}
                  </option>
                ))}
              </Box>
            </Box>

            <Button
              variant="contained"
              startIcon={
                selectedJob?.status === 'paused'
                  ? <ActiveIcon />
                  : <PausedIcon />
              }
              disabled={
                companyLoading ||
                !company ||
                !company.is_active ||
                !selectedJob ||
                selectedJob.status === 'closed'
              }
              onClick={() => {
                if (!selectedJob) return;
                onUpdateJob(selectedJob.id, {
                  status: selectedJob.status === 'active' ? 'paused' : 'active',
                });
              }}
              sx={{
                minWidth: 170,
                height: 48,
                px: 2.5,
                borderRadius: 1.5,
                fontWeight: 800,
                whiteSpace: 'nowrap',
                bgcolor: selectedJob?.status === 'paused' ? '#2e7d32' : '#ed6c02',
                color: '#ffffff',
                boxShadow: '0 3px 8px rgba(0,0,0,0.18)',
                '&:hover': {
                  bgcolor: selectedJob?.status === 'paused' ? '#1b5e20' : '#d45f00',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 5px 12px rgba(0,0,0,0.22)',
                },
                '&.Mui-disabled': {
                  bgcolor: 'rgba(255,255,255,0.25)',
                  color: 'rgba(255,255,255,0.65)',
                },
                transition: 'all 0.2s ease',
              }}
            >
              {selectedJob?.status === 'paused'
                ? 'Reativar vaga'
                : selectedJob?.status === 'closed'
                  ? 'Vaga encerrada'
                  : 'Pausar vaga'}
            </Button>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleNewClick}
              disabled={companyLoading || !company || !company.is_active}
              sx={{
                minWidth: 155,
                height: 48,
                px: 2.5,
                borderRadius: 1.5,
                fontWeight: 800,
                whiteSpace: 'nowrap',
                bgcolor: '#ffffff',
                color: '#14558a',
                boxShadow: '0 3px 8px rgba(0,0,0,0.18)',
                '&:hover': {
                  bgcolor: '#eaf4fc',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 5px 12px rgba(0,0,0,0.22)',
                },
                '&.Mui-disabled': {
                  bgcolor: 'rgba(255,255,255,0.35)',
                  color: 'rgba(255,255,255,0.65)',
                },
                transition: 'all 0.2s ease',
              }}
            >
              Nova Vaga
            </Button>
          </Box>
        </Box>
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
              onClick={handleNewClick}
              disabled={companyLoading || !company || !company.is_active}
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
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      mb: 2,
                      mx: -2,
                      mt: -2,
                      px: 2,
                      py: 2,
                      borderRadius: '8px 8px 0 0',
                      background: 'linear-gradient(120deg, #102a43 0%, #1769aa 100%)',
                    }}
                  >
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ color: '#ffffff', fontWeight: 800, mb: 1 }}>
                        {job.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.82)' }}>
                        {job.department}
                      </Typography>
                    </Box>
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

      {/* Dialog de confirmação de encerramento */}
      <Dialog
        open={deleteDialogOpen}
        onClose={cancelDelete}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ color: '#000000' }}>
          Encerrar vaga
        </DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            A vaga será encerrada, mas seus dados e históricos serão preservados.
          </Alert>
          <Typography sx={{ color: '#000000' }}>
            Confirma o encerramento da vaga <strong>"{jobToDelete?.title}"</strong>? Ela poderá ser reativada posteriormente.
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
            Encerrar vaga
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
