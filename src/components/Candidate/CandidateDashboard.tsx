import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Tabs,
  Tab,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import EventOutlinedIcon from '@mui/icons-material/EventOutlined';
import {
  api,
  PublicJobDTO,
  ApplicationCandidateDTO,
  ApplicationStatus,
  CandidateProfileDTO,
} from '../../services/api';

interface CandidateDashboardProps {
  email: string;
  onLogout: () => void;
}

export function CandidateDashboard({
  email,
  onLogout,
}: CandidateDashboardProps) {
  const [jobs, setJobs] = useState<PublicJobDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('all');
  const [level, setLevel] = useState('all');
  const [selectedJob, setSelectedJob] = useState<PublicJobDTO | null>(null);
  const [applications, setApplications] = useState<ApplicationCandidateDTO[]>([]);
  const [applicationsLoading, setApplicationsLoading] = useState(true);
  const [applicationsError, setApplicationsError] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [applicationJob, setApplicationJob] = useState<PublicJobDTO | null>(null);
  const [submittingApplication, setSubmittingApplication] = useState(false);
  const [applicationFeedback, setApplicationFeedback] = useState('');
  const [profile, setProfile] = useState<CandidateProfileDTO>({
    fullName: '',
    phone: '',
    city: '',
    state: '',
  });
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');



  useEffect(() => {
    let active = true;

    api.listAvailableJobs()
      .then((data) => {
        if (active) setJobs(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Não foi possível carregar as vagas disponíveis.'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    api.listMyApplications()
      .then((data) => {
        if (active) setApplications(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setApplicationsError(
            err instanceof Error
              ? err.message
              : 'Não foi possível carregar suas candidaturas.'
          );
        }
      })
      .finally(() => {
        if (active) setApplicationsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    api.getCandidateProfile()
      .then((data) => {
        if (active) setProfile(data);
      })
      .catch((err: unknown) => {
        if (active) {
          setProfileError(
            err instanceof Error
              ? err.message
              : 'Não foi possível carregar seu perfil.'
          );
        }
      })
      .finally(() => {
        if (active) setProfileLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSaveProfile = async () => {
    if (profileSaving) return;

    setProfileSaving(true);
    setProfileError('');
    setProfileSuccess('');

    try {
      const updated = await api.updateCandidateProfile({
        fullName: profile.fullName.trim(),
        phone: profile.phone?.trim() || undefined,
        city: profile.city?.trim() || undefined,
        state: profile.state?.trim().toUpperCase() || undefined,
      });

      setProfile(updated);
      setProfileSuccess('Perfil atualizado com sucesso.');
    } catch (err) {
      setProfileError(
        err instanceof Error
          ? err.message
          : 'Não foi possível atualizar seu perfil.'
      );
    } finally {
      setProfileSaving(false);
    }
  };

  const applicationStatusLabels: Record<ApplicationStatus, string> = {
    received: 'Recebida',
    in_review: 'Em análise',
    shortlisted: 'Pré-selecionado',
    interview: 'Entrevista',
    approved: 'Aprovado',
    rejected: 'Reprovado',
  };

  const applicationStatusColors: Record<
    ApplicationStatus,
    'default' | 'info' | 'warning' | 'secondary' | 'success' | 'error'
  > = {
    received: 'info',
    in_review: 'warning',
    shortlisted: 'secondary',
    interview: 'info',
    approved: 'success',
    rejected: 'error',
  };

  const hasApplied = (jobId: number) =>
    applications.some((application) => application.jobId === jobId);

  const handleApply = async () => {
    if (!applicationJob || submittingApplication) return;

    setSubmittingApplication(true);
    setApplicationFeedback('');

    try {
      const application = await api.createApplication(applicationJob.id);
      setApplications((current) => [
        application,
        ...current.filter((item) => item.id !== application.id),
      ]);
      setApplicationJob(null);
      setSelectedJob(null);
      setActiveTab(1);
    } catch (err) {
      setApplicationFeedback(
        err instanceof Error
          ? err.message
          : 'Não foi possível enviar sua candidatura.'
      );
    } finally {
      setSubmittingApplication(false);
    }
  };

  const departments = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.department).filter(Boolean))).sort(),
    [jobs]
  );

  const levels = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.level).filter(Boolean))).sort(),
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    const term = search.trim().toLocaleLowerCase('pt-BR');

    return jobs.filter((job) => {
      const matchesSearch =
        !term ||
        [
          job.title,
          job.companyName,
          job.department,
          job.level,
          job.description,
          ...job.requiredSkills.map((skill) => skill.name),
          ...job.desiredSkills.map((skill) => skill.name),
        ]
          .join(' ')
          .toLocaleLowerCase('pt-BR')
          .includes(term);

      return (
        matchesSearch &&
        (department === 'all' || job.department === department) &&
        (level === 'all' || job.level === level)
      );
    });
  }, [jobs, search, department, level]);

  const formatDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? 'Data não informada'
      : date.toLocaleDateString('pt-BR');
  };

  const truncate = (value: string, max = 180) =>
    value.length > max ? `${value.slice(0, max).trim()}...` : value;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fb' }}>
      <Box
        sx={{
          bgcolor: '#fff',
          borderBottom: '1px solid',
          borderColor: 'divider',
          py: 2,
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={2}
          >
            <Box>
              <Typography variant="h5" fontWeight={800} color="primary">
                Talent Working Pro
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Área do candidato
              </Typography>
            </Box>

            <Stack
              direction="row"
              alignItems="center"
              spacing={2}
              className="candidate-header-actions"
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}
              >
                {email}
              </Typography>
              <Button
                variant="contained"
                color="primary"
                className="candidate-logout-button"
                startIcon={<LogoutIcon />}
                onClick={onLogout}
              >
                Sair
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight={800} gutterBottom>
            Encontre sua próxima oportunidade
          </Typography>
          <Typography color="text.secondary">
            Confira as vagas publicadas pelas empresas e encontre oportunidades
            alinhadas ao seu perfil profissional.
          </Typography>
        </Box>

        <Tabs
          value={activeTab}
          onChange={(_, value: number) => setActiveTab(value)}
          sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Vagas disponíveis" />
          <Tab
            label={`Minhas candidaturas (${applications.length})`}
          />
          <Tab label="Meu perfil" />
        </Tabs>

        {activeTab === 0 && (
        <>
        <Card sx={{ mb: 3, borderRadius: 3 }} elevation={0}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Buscar vagas"
                  placeholder="Cargo, empresa, competência..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <FormControl fullWidth>
                  <InputLabel id="department-filter-label">Departamento</InputLabel>
                  <Select
                    labelId="department-filter-label"
                    value={department}
                    label="Departamento"
                    onChange={(event) => setDepartment(event.target.value)}
                  >
                    <MenuItem value="all">Todos</MenuItem>
                    {departments.map((item) => (
                      <MenuItem key={item} value={item}>{item}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <FormControl fullWidth>
                  <InputLabel id="level-filter-label">Nível</InputLabel>
                  <Select
                    labelId="level-filter-label"
                    value={level}
                    label="Nível"
                    onChange={(event) => setLevel(event.target.value)}
                  >
                    <MenuItem value="all">Todos</MenuItem>
                    {levels.map((item) => (
                      <MenuItem key={item} value={item}>{item}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 2 }}
        >
          <Typography variant="h6" fontWeight={700}>
            Vagas disponíveis
          </Typography>
          {!loading && (
            <Chip
              label={`${filteredJobs.length} ${filteredJobs.length === 1 ? 'vaga' : 'vagas'}`}
              color="primary"
              variant="outlined"
            />
          )}
        </Stack>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        )}

        {!loading && error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {!loading && !error && filteredJobs.length === 0 && (
          <Card elevation={0} sx={{ borderRadius: 3 }}>
            <CardContent sx={{ textAlign: 'center', py: 7 }}>
              <WorkOutlineIcon sx={{ fontSize: 52, color: 'text.disabled', mb: 1 }} />
              <Typography variant="h6" fontWeight={700} gutterBottom>
                {jobs.length === 0
                  ? 'Nenhuma vaga disponível no momento'
                  : 'Nenhuma vaga encontrada'}
              </Typography>
              <Typography color="text.secondary">
                {jobs.length === 0
                  ? 'Novas oportunidades aparecerão aqui quando forem publicadas.'
                  : 'Experimente alterar os termos da busca ou os filtros.'}
              </Typography>
            </CardContent>
          </Card>
        )}

        {!loading && !error && filteredJobs.length > 0 && (
          <Grid container spacing={2.5}>
            {filteredJobs.map((job) => (
              <Grid size={{ xs: 12, md: 6 }} key={job.id}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: '0.2s',
                    '&:hover': {
                      borderColor: 'primary.main',
                      boxShadow: 3,
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack
                      direction="row"
                      alignItems="flex-start"
                      justifyContent="space-between"
                      spacing={1}
                    >
                      <Box>
                        <Typography variant="h6" fontWeight={800}>
                          {job.title}
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={0.7} sx={{ mt: 0.5 }}>
                          <BusinessOutlinedIcon fontSize="small" color="action" />
                          <Typography color="text.secondary" variant="body2">
                            {job.companyName}
                          </Typography>
                        </Stack>
                      </Box>
                      <Chip label={job.level} color="primary" size="small" />
                    </Stack>

                    <Stack direction="row" spacing={1} sx={{ my: 2, flexWrap: 'wrap', gap: 0.5 }}>
                      <Chip label={job.department} size="small" variant="outlined" />
                      <Chip
                        icon={<EventOutlinedIcon />}
                        label={formatDate(job.createdAt)}
                        size="small"
                        variant="outlined"
                      />
                    </Stack>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ whiteSpace: 'pre-line', mb: 2 }}
                    >
                      {truncate(job.description)}
                    </Typography>

                    {job.requiredSkills.length > 0 && (
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="caption" fontWeight={700} color="text.secondary">
                          COMPETÊNCIAS EXIGIDAS
                        </Typography>
                        <Stack direction="row" flexWrap="wrap" gap={0.7} sx={{ mt: 1 }}>
                          {job.requiredSkills.slice(0, 5).map((skill, index) => (
                            <Chip
                              key={`${skill.name}-${index}`}
                              label={skill.name}
                              size="small"
                              variant="outlined"
                            />
                          ))}
                          {job.requiredSkills.length > 5 && (
                            <Chip
                              label={`+${job.requiredSkills.length - 5}`}
                              size="small"
                            />
                          )}
                        </Stack>
                      </Box>
                    )}

                    <Button
                      variant="contained"
                      fullWidth
                      onClick={() => setSelectedJob(job)}
                    >
                      Ver detalhes da vaga
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
        </>
        )}

        {activeTab === 1 && (
          <Box>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Minhas candidaturas
            </Typography>
            {applicationsLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                <CircularProgress />
              </Box>
            )}
            {!applicationsLoading && applicationsError && (
              <Alert severity="error">{applicationsError}</Alert>
            )}
            {!applicationsLoading && !applicationsError && applications.length === 0 && (
              <Card elevation={0} sx={{ borderRadius: 3 }}>
                <CardContent sx={{ textAlign: 'center', py: 7 }}>
                  <WorkOutlineIcon sx={{ fontSize: 52, color: 'text.disabled', mb: 1 }} />
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    Você ainda não se candidatou
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 2 }}>
                    Explore as vagas disponíveis e envie sua primeira candidatura.
                  </Typography>
                  <Button variant="contained" onClick={() => setActiveTab(0)}>
                    Ver vagas disponíveis
                  </Button>
                </CardContent>
              </Card>
            )}
            {!applicationsLoading && !applicationsError && applications.length > 0 && (
              <Stack spacing={2}>
                {applications.map((application) => (
                  <Card key={application.id} elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
                    <CardContent>
                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        justifyContent="space-between"
                        alignItems={{ xs: 'flex-start', sm: 'center' }}
                        spacing={2}
                      >
                        <Box>
                          <Typography variant="h6" fontWeight={700}>
                            {application.jobTitle}
                          </Typography>
                          <Typography color="text.secondary" variant="body2">
                            {application.companyName}
                          </Typography>
                          <Typography color="text.secondary" variant="caption">
                            Candidatura enviada em {formatDate(application.createdAt)}
                          </Typography>
                        </Box>
                        <Chip
                          label={applicationStatusLabels[application.status]}
                          color={applicationStatusColors[application.status]}
                        />
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            )}
          </Box>
        )}

        {activeTab === 2 && (
          <Box>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Meus dados pessoais
            </Typography>

            {profileLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                <CircularProgress />
              </Box>
            )}

            {!profileLoading && (
              <Card elevation={0} sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Stack spacing={2}>
                    <Typography color="text.secondary" variant="body2">
                      Mantenha seus dados atualizados para facilitar o contato
                      das empresas durante os processos seletivos.
                    </Typography>

                    {profileError && (
                      <Alert severity="error">{profileError}</Alert>
                    )}

                    {profileSuccess && (
                      <Alert severity="success">{profileSuccess}</Alert>
                    )}

                    <TextField
                      fullWidth
                      required
                      label="Nome completo"
                      value={profile.fullName}
                      onChange={(event) =>
                        setProfile({ ...profile, fullName: event.target.value })
                      }
                    />

                    <TextField
                      fullWidth
                      label="Telefone"
                      value={profile.phone || ''}
                      onChange={(event) =>
                        setProfile({ ...profile, phone: event.target.value })
                      }
                    />

                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 8 }}>
                        <TextField
                          fullWidth
                          label="Cidade"
                          value={profile.city || ''}
                          onChange={(event) =>
                            setProfile({ ...profile, city: event.target.value })
                          }
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                          fullWidth
                          label="Estado (UF)"
                          inputProps={{ maxLength: 2 }}
                          value={profile.state || ''}
                          onChange={(event) =>
                            setProfile({
                              ...profile,
                              state: event.target.value.toUpperCase(),
                            })
                          }
                        />
                      </Grid>
                    </Grid>

                    <Box>
                      <Button
                        variant="contained"
                        onClick={handleSaveProfile}
                        disabled={
                          profileSaving ||
                          profile.fullName.trim().length < 2
                        }
                      >
                        {profileSaving ? (
                          <CircularProgress size={22} color="inherit" />
                        ) : (
                          'Salvar alterações'
                        )}
                      </Button>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            )}
          </Box>
        )}

      </Container>

      <Dialog
        open={Boolean(selectedJob)}
        onClose={() => setSelectedJob(null)}
        fullWidth
        maxWidth="md"
      >
        {selectedJob && (
          <>
            <DialogTitle sx={{ pb: 1 }}>
              <Typography variant="h5" fontWeight={800}>
                {selectedJob.title}
              </Typography>
              <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5 }}>
                {selectedJob.companyName}
              </Typography>
            </DialogTitle>

            <DialogContent dividers>
              <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
                <Chip label={selectedJob.department} color="primary" variant="outlined" />
                <Chip label={selectedJob.level} variant="outlined" />
                <Chip label={`Publicada em ${formatDate(selectedJob.createdAt)}`} variant="outlined" />
              </Stack>

              <Typography variant="h6" fontWeight={700} gutterBottom>
                Descrição da vaga
              </Typography>
              <Typography sx={{ whiteSpace: 'pre-line', mb: 3 }}>
                {selectedJob.description}
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Typography variant="h6" fontWeight={700} gutterBottom>
                Competências obrigatórias
              </Typography>
              {selectedJob.requiredSkills.length > 0 ? (
                <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
                  {selectedJob.requiredSkills.map((skill, index) => (
                    <Chip
                      key={`${skill.name}-${index}`}
                      label={`${skill.name} · ${skill.level}`}
                      variant="outlined"
                    />
                  ))}
                </Stack>
              ) : (
                <Typography color="text.secondary" sx={{ mb: 3 }}>
                  Não especificadas.
                </Typography>
              )}

              <Typography variant="h6" fontWeight={700} gutterBottom>
                Competências desejáveis
              </Typography>
              {selectedJob.desiredSkills.length > 0 ? (
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {selectedJob.desiredSkills.map((skill, index) => (
                    <Chip
                      key={`${skill.name}-${index}`}
                      label={`${skill.name} · ${skill.level}`}
                      variant="outlined"
                    />
                  ))}
                </Stack>
              ) : (
                <Typography color="text.secondary">
                  Não especificadas.
                </Typography>
              )}
            </DialogContent>

            <DialogActions sx={{ p: 2, justifyContent: 'space-between' }}>
              <Button onClick={() => setSelectedJob(null)}>
                Fechar
              </Button>
              {hasApplied(selectedJob.id) ? (
                <Button variant="contained" disabled>
                  Você já se candidatou
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={() => {
                    setApplicationFeedback('');
                    setApplicationJob(selectedJob);
                  }}
                >
                  Candidatar-se
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      <Dialog
        open={Boolean(applicationJob)}
        onClose={() => {
          if (!submittingApplication) {
            setApplicationJob(null);
            setApplicationFeedback('');
          }
        }}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Confirmar candidatura</DialogTitle>
        <DialogContent>
          <Typography>
            Deseja realmente se candidatar à vaga
            {applicationJob ? ` "${applicationJob.title}"` : ''}?
          </Typography>
          <Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>
            Sua candidatura será enviada à empresa responsável pela vaga.
          </Typography>
          {applicationFeedback && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {applicationFeedback}
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => {
              setApplicationJob(null);
              setApplicationFeedback('');
            }}
            disabled={submittingApplication}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={handleApply}
            disabled={submittingApplication}
          >
            {submittingApplication ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              'Confirmar candidatura'
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
