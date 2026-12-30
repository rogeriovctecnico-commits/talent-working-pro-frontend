import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  MenuItem,
  TextField,
  Paper,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import {
  Apartment as CompanyIcon,
  CheckCircle as ActiveIcon,
  HighlightOff as InactiveIcon,
  PeopleAlt as UsersIcon,
  WorkOutline as JobsIcon,
  Refresh as RefreshIcon,
  PowerSettingsNew as PowerIcon,
  ArrowBack as BackIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  Business as BusinessIcon,
  AddBusiness as AddBusinessIcon,
} from '@mui/icons-material';
import { api, AdminCompanyDTO, AdminCompanyCreateDTO, AdminPlanDTO } from '../../services/api';

interface PlatformAdminProps {
  darkMode: boolean;
  onDarkModeToggle: () => void;
  onBack: () => void;
  onLogout: () => void;
}

interface NotificationState {
  open: boolean;
  message: string;
  severity: 'success' | 'error' | 'info';
}

export const PlatformAdmin: React.FC<PlatformAdminProps> = ({
  darkMode,
  onDarkModeToggle,
  onBack,
  onLogout,
}) => {
  const theme = useTheme();
  const [companies, setCompanies] = useState<AdminCompanyDTO[]>([]);
  const [plans, setPlans] = useState<AdminPlanDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [creatingCompany, setCreatingCompany] = useState(false);
  const [companyForm, setCompanyForm] = useState<AdminCompanyCreateDTO>({
    companyName: '',
    planId: 0,
    cnpj: '',
    phone: '',
    website: '',
    adminFullName: '',
    adminEmail: '',
    adminPassword: '',
  });
  const [selectedCompany, setSelectedCompany] =
    useState<AdminCompanyDTO | null>(null);
  const [notification, setNotification] = useState<NotificationState>({
    open: false,
    message: '',
    severity: 'success',
  });

  const loadCompanies = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.listAdminCompanies();
      setCompanies(data);
    } catch (error) {
      setNotification({
        open: true,
        message:
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar as empresas.',
        severity: 'error',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const loadAdminPlans = useCallback(async () => {
    setLoadingPlans(true);
    try {
      const data = await api.listAdminPlans();
      setPlans(data);
    } catch (error) {
      setNotification({
        open: true,
        message:
          error instanceof Error
            ? error.message
            : 'Não foi possível carregar os planos comerciais.',
        severity: 'error',
      });
    } finally {
      setLoadingPlans(false);
    }
  }, []);

  useEffect(() => {
    void loadCompanies();
    void loadAdminPlans();
  }, [loadCompanies, loadAdminPlans]);

  const showNotification = (
    message: string,
    severity: NotificationState['severity']
  ) => {
    setNotification({ open: true, message, severity });
  };

  const handleStatusUpdate = async () => {
    if (!selectedCompany) return;

    const company = selectedCompany;
    const newStatus = !company.is_active;

    setUpdatingId(company.id);
    setSelectedCompany(null);

    try {
      const updated = await api.updateCompanyStatus(company.id, newStatus);

      setCompanies((current) =>
        current.map((item) => (item.id === updated.id ? updated : item))
      );

      showNotification(
        newStatus
          ? 'Empresa ativada com sucesso.'
          : 'Empresa desativada com sucesso.',
        'success'
      );
    } catch (error) {
      showNotification(
        error instanceof Error
          ? error.message
          : 'Não foi possível atualizar a empresa.',
        'error'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleApproveCompany = async (company: AdminCompanyDTO) => {
    setUpdatingId(company.id);

    try {
      const updated = await api.approveAdminCompany(company.id);

      setCompanies((current) =>
        current.map((item) => (item.id === updated.id ? updated : item))
      );

      showNotification(
        `Empresa ${company.name} aprovada com sucesso.`,
        'success'
      );
    } catch (error) {
      showNotification(
        error instanceof Error
          ? error.message
          : 'Não foi possível aprovar a empresa.',
        'error'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleCreateCompany = async () => {
    if (
      !companyForm.companyName.trim() ||
      !companyForm.planId ||
      !companyForm.adminFullName.trim() ||
      !companyForm.adminEmail.trim() ||
      companyForm.adminPassword.length < 8
    ) {
      showNotification(
        'Preencha os campos obrigatórios. A senha deve ter pelo menos 8 caracteres.',
        'error'
      );
      return;
    }

    setCreatingCompany(true);

    try {
      await api.createAdminCompany({
        ...companyForm,
        companyName: companyForm.companyName.trim(),
        adminFullName: companyForm.adminFullName.trim(),
        adminEmail: companyForm.adminEmail.trim().toLowerCase(),
        cnpj: companyForm.cnpj?.trim() || undefined,
        phone: companyForm.phone?.trim() || undefined,
        website: companyForm.website?.trim() || undefined,
      });

      setCreateDialogOpen(false);
      setCompanyForm({
        companyName: '',
        planId: 0,
        cnpj: '',
        phone: '',
        website: '',
        adminFullName: '',
        adminEmail: '',
        adminPassword: '',
      });

      await loadCompanies();
      showNotification('Empresa cadastrada com sucesso.', 'success');
    } catch (error) {
      showNotification(
        error instanceof Error
          ? error.message
          : 'Não foi possível cadastrar a empresa.',
        'error'
      );
    } finally {
      setCreatingCompany(false);
    }
  };

  const totalCompanies = companies.length;
  const activeCompanies = companies.filter((company) => company.is_active).length;
  const inactiveCompanies = totalCompanies - activeCompanies;
  const totalUsers = companies.reduce(
    (total, company) => total + company.user_count,
    0
  );
  const totalJobs = companies.reduce(
    (total, company) => total + company.job_count,
    0
  );

  const stats = [
    {
      label: 'Total de empresas',
      value: totalCompanies,
      icon: <CompanyIcon />,
      color: theme.palette.primary.main,
      description: 'Empresas cadastradas',
    },
    {
      label: 'Empresas ativas',
      value: activeCompanies,
      icon: <ActiveIcon />,
      color: theme.palette.success.main,
      description: 'Com acesso liberado',
    },
    {
      label: 'Empresas inativas',
      value: inactiveCompanies,
      icon: <InactiveIcon />,
      color: theme.palette.error.main,
      description: 'Com acesso suspenso',
    },
    {
      label: 'Usuários vinculados',
      value: totalUsers,
      icon: <UsersIcon />,
      color: theme.palette.info.main,
      description: 'Em todas as empresas',
    },
    {
      label: 'Vagas cadastradas',
      value: totalJobs,
      icon: <JobsIcon />,
      color: theme.palette.warning.main,
      description: 'Em todas as empresas',
    },
  ];

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat('pt-BR', {
      dateStyle: 'short',
      timeZone: 'America/Sao_Paulo',
    }).format(new Date(date));

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
        pb: 5,
      }}
    >
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: '#fff',
          px: { xs: 2, md: 4 },
          py: 2,
          mb: 4,
          boxShadow: 2,
        }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'stretch', sm: 'center' }}
          justifyContent="space-between"
          spacing={2}
        >
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Avatar
              sx={{
                bgcolor: 'rgba(255,255,255,0.18)',
                color: '#fff',
                width: 46,
                height: 46,
              }}
            >
              <BusinessIcon />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                Administração da Plataforma
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                Central de gerenciamento de empresas
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Tooltip title={darkMode ? 'Ativar tema claro' : 'Ativar tema escuro'}>
              <IconButton
                onClick={onDarkModeToggle}
                aria-label="Alternar tema"
                sx={{ color: '#fff' }}
              >
                {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>
            <Button
              color="inherit"
              startIcon={<BackIcon />}
              onClick={onBack}
              sx={{ borderColor: 'rgba(255,255,255,0.6)' }}
            >
              Voltar à empresa
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              onClick={onLogout}
              sx={{ borderColor: 'rgba(255,255,255,0.6)' }}
            >
              Sair
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1440, mx: 'auto', px: { xs: 2, md: 4 } }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Visão geral
          </Typography>
          <Typography color="text.secondary">
            Acompanhe as empresas cadastradas e gerencie o acesso à plataforma.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(5, 1fr)',
            },
            gap: 2,
            mb: 4,
          }}
        >
          {stats.map((stat) => (
            <Card
              key={stat.label}
              elevation={0}
              sx={{
                height: '100%',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" color="text.secondary">
                    {stat.label}
                  </Typography>
                  <Avatar
                    sx={{
                      width: 38,
                      height: 38,
                      bgcolor: `${stat.color}20`,
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </Avatar>
                </Stack>
                <Typography variant="h4" fontWeight={700} sx={{ mt: 1.5 }}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {stat.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        <Paper
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            alignItems={{ xs: 'stretch', sm: 'center' }}
            justifyContent="space-between"
            spacing={2}
            sx={{ p: 3 }}
          >
            <Box>
              <Typography variant="h6" fontWeight={700}>
                Empresas cadastradas
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Consulte os dados e controle o acesso de cada empresa.
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Button
                variant="contained"
                startIcon={<AddBusinessIcon />}
                onClick={() => {
                  if (loadingPlans) return;
                  if (plans.length === 0) {
                    showNotification(
                      'Cadastre ou ative um plano comercial antes de criar uma empresa.',
                      'error'
                    );
                    return;
                  }
                  setCreateDialogOpen(true);
                }}
                disabled={loadingPlans || plans.length === 0}
              >
                Cadastrar empresa
              </Button>
              <Button
                variant="outlined"
                startIcon={<RefreshIcon />}
                onClick={() => void loadCompanies()}
                disabled={loading}
              >
                Atualizar lista
              </Button>
            </Stack>
          </Stack>

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : companies.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8, px: 2 }}>
              <CompanyIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
              <Typography fontWeight={600}>Nenhuma empresa encontrada</Typography>
              <Typography variant="body2" color="text.secondary">
                As empresas cadastradas aparecerão nesta área.
              </Typography>
            </Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'action.hover' }}>
                    <TableCell sx={{ fontWeight: 700 }}>Empresa</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Identificação</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 700 }}>
                      Usuários
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 700 }}>
                      Vagas
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Situação</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Cadastro</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700 }}>
                      Ação
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {companies.map((company) => (
                    <TableRow
                      key={company.id}
                      hover
                      sx={{ '&:last-child td': { borderBottom: 0 } }}
                    >
                      <TableCell sx={{ minWidth: 210 }}>
                        <Stack direction="row" alignItems="center" spacing={1.5}>
                          <Avatar
                            sx={{
                              bgcolor: 'primary.main',
                              color: '#fff',
                              width: 36,
                              height: 36,
                            }}
                          >
                            <CompanyIcon fontSize="small" />
                          </Avatar>
                          <Box>
                            <Typography fontWeight={600}>
                              {company.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Empresa #{company.id}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>
                      <TableCell sx={{ minWidth: 180 }}>
                        <Typography variant="body2" color="text.secondary">
                          {company.slug}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          size="small"
                          icon={<UsersIcon />}
                          label={company.user_count}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          size="small"
                          icon={<JobsIcon />}
                          label={company.job_count}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Stack spacing={0.75} alignItems="flex-start">
                          <Chip
                            size="small"
                            icon={company.is_active ? <ActiveIcon /> : <InactiveIcon />}
                            label={company.is_active ? 'Ativa' : 'Inativa'}
                            color={company.is_active ? 'success' : 'error'}
                            variant="outlined"
                          />
                          <Chip
                            size="small"
                            icon={<ActiveIcon />}
                            label={company.is_approved ? 'Aprovada' : 'Pendente'}
                            color={company.is_approved ? 'success' : 'warning'}
                            variant="outlined"
                          />
                        </Stack>
                      </TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>
                        {formatDate(company.created_at)}
                      </TableCell>
                      <TableCell align="right" sx={{ minWidth: 180 }}>
                        <Stack spacing={1} alignItems="flex-end">
                          {!company.is_approved && (
                            <Button
                              size="small"
                              variant="contained"
                              color="success"
                              startIcon={
                                updatingId === company.id ? (
                                  <CircularProgress size={15} color="inherit" />
                                ) : (
                                  <ActiveIcon />
                                )
                              }
                              disabled={updatingId !== null}
                              onClick={() => void handleApproveCompany(company)}
                            >
                              Aprovar
                            </Button>
                          )}
                          <Button
                            size="small"
                            variant="outlined"
                            color={company.is_active ? 'error' : 'success'}
                            startIcon={
                              updatingId === company.id ? (
                                <CircularProgress size={15} />
                              ) : (
                                <PowerIcon />
                              )
                            }
                            disabled={updatingId !== null}
                            onClick={() => setSelectedCompany(company)}
                            sx={{
                              color: `${company.is_active ? theme.palette.error.main : theme.palette.success.main} !important`,
                              borderColor: `${company.is_active ? theme.palette.error.main : theme.palette.success.main} !important`,
                              '&:hover': {
                                borderColor: `${company.is_active ? theme.palette.error.dark : theme.palette.success.dark} !important`,
                                backgroundColor: `${company.is_active ? theme.palette.error.main : theme.palette.success.main}14 !important`,
                              },
                            }}
                          >
                            {company.is_active ? 'Desativar' : 'Ativar'}
                          </Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
          <Box
            sx={{
              px: 3,
              py: 2,
              borderTop: '1px solid',
              borderColor: 'divider',
              bgcolor: 'action.hover',
            }}
          >
            <Typography variant="caption" color="text.secondary">
              {companies.length} empresa(s) cadastrada(s)
            </Typography>
          </Box>
        </Paper>
      </Box>

      <Dialog
        open={createDialogOpen}
        onClose={() => {
          if (!creatingCompany) setCreateDialogOpen(false);
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Cadastrar nova empresa</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            Cadastre a empresa e crie o acesso do seu primeiro administrador.
          </DialogContentText>

          <Stack spacing={2} sx={{ mt: 1 }}>
            <Typography variant="subtitle2" fontWeight={700}>
              Dados da empresa
            </Typography>
            <TextField
              label="Nome da empresa"
              value={companyForm.companyName}
              onChange={(event) =>
                setCompanyForm((current) => ({
                  ...current,
                  companyName: event.target.value,
                }))
              }
              required
              fullWidth
              inputProps={{ maxLength: 200 }}
            />
            <TextField
              label="CNPJ"
              value={companyForm.cnpj}
              onChange={(event) =>
                setCompanyForm((current) => ({
                  ...current,
                  cnpj: event.target.value,
                }))
              }
              fullWidth
              placeholder="00.000.000/0000-00"
              inputProps={{ maxLength: 18 }}
            />
            <TextField
              label="Telefone"
              value={companyForm.phone}
              onChange={(event) =>
                setCompanyForm((current) => ({
                  ...current,
                  phone: event.target.value,
                }))
              }
              fullWidth
              inputProps={{ maxLength: 50 }}
            />
            <TextField
              label="Website"
              value={companyForm.website}
              onChange={(event) =>
                setCompanyForm((current) => ({
                  ...current,
                  website: event.target.value,
                }))
              }
              fullWidth
              placeholder="https://www.empresa.com.br"
              inputProps={{ maxLength: 255 }}
            />

            <TextField
              select
              required
              fullWidth
              label="Plano comercial"
              value={companyForm.planId || ''}
              onChange={(event) =>
                setCompanyForm((current) => ({
                  ...current,
                  planId: Number(event.target.value),
                }))
              }
              disabled={loadingPlans || plans.length === 0}
              helperText={
                loadingPlans
                  ? 'Carregando planos...'
                  : plans.length === 0
                    ? 'Nenhum plano ativo disponível.'
                    : 'O plano será associado à empresa no cadastro.'
              }
            >
              {plans.map((plan) => {
                const price =
                  plan.promotional_price_cents ?? plan.monthly_price_cents;
                const formattedPrice = new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: plan.currency,
                }).format(price / 100);

                return (
                  <MenuItem key={plan.id} value={plan.id}>
                    {`${plan.name} — ${formattedPrice}/mês — ${plan.max_jobs} vagas — ${plan.max_recruiters} recrutadores`}
                  </MenuItem>
                );
              })}
            </TextField>

            <Box sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 2 }}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 2 }}>
                Primeiro administrador
              </Typography>
              <Stack spacing={2}>
                <TextField
                  label="Nome completo"
                  value={companyForm.adminFullName}
                  onChange={(event) =>
                    setCompanyForm((current) => ({
                      ...current,
                      adminFullName: event.target.value,
                    }))
                  }
                  required
                  fullWidth
                  inputProps={{ maxLength: 200 }}
                />
                <TextField
                  label="E-mail de acesso"
                  type="email"
                  value={companyForm.adminEmail}
                  onChange={(event) =>
                    setCompanyForm((current) => ({
                      ...current,
                      adminEmail: event.target.value,
                    }))
                  }
                  required
                  fullWidth
                />
                <TextField
                  label="Senha inicial"
                  type="password"
                  value={companyForm.adminPassword}
                  onChange={(event) =>
                    setCompanyForm((current) => ({
                      ...current,
                      adminPassword: event.target.value,
                    }))
                  }
                  required
                  fullWidth
                  helperText="Mínimo de 8 caracteres."
                  inputProps={{ minLength: 8, maxLength: 128 }}
                />
              </Stack>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            color="inherit"
            onClick={() => setCreateDialogOpen(false)}
            disabled={creatingCompany}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            startIcon={
              creatingCompany ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <AddBusinessIcon />
              )
            }
            onClick={() => void handleCreateCompany()}
            disabled={creatingCompany}
          >
            {creatingCompany ? 'Cadastrando...' : 'Cadastrar empresa'}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={Boolean(selectedCompany)}
        onClose={() => setSelectedCompany(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>
          {selectedCompany?.is_active ? 'Desativar empresa?' : 'Ativar empresa?'}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {selectedCompany?.is_active
              ? `A empresa "${selectedCompany?.name}" perderá o acesso às funcionalidades empresariais da plataforma.`
              : `A empresa "${selectedCompany?.name}" voltará a ter acesso às funcionalidades empresariais da plataforma.`}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setSelectedCompany(null)} color="inherit">
            Cancelar
          </Button>
          <Button
            onClick={() => void handleStatusUpdate()}
            variant="contained"
            color={selectedCompany?.is_active ? 'error' : 'success'}
          >
            Confirmar
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={notification.open}
        autoHideDuration={6000}
        onClose={() =>
          setNotification((current) => ({ ...current, open: false }))
        }
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          severity={notification.severity}
          variant="filled"
          onClose={() =>
            setNotification((current) => ({ ...current, open: false }))
          }
          sx={{ width: '100%' }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};
