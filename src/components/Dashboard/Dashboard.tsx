import React, { useEffect, useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  LinearProgress,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import {
  WorkOutline,
  PeopleOutline,
  AssessmentOutlined,
  TrendingUp,
  Refresh,
  PersonAddAlt1,
  AnalyticsOutlined,
  BusinessCenter,
  CheckCircleOutline,
} from "@mui/icons-material";
import {
  api,
  CompanyAnalyticsDashboardDTO,
} from "../../services/api";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
}

function MetricCard({
  title,
  value,
  subtitle,
  icon,
  color,
}: MetricCardProps) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.09)",
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
              fontWeight={600}
              gutterBottom
            >
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight={800}
              sx={{ mt: 1, letterSpacing: "-1px" }}
            >
              {value}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block", mt: 1 }}
            >
              {subtitle}
            </Typography>
          </Box>

          <Avatar
            variant="rounded"
            sx={{
              width: 48,
              height: 48,
              bgcolor: `${color}18`,
              color,
              borderRadius: 2.5,
            }}
          >
            {icon}
          </Avatar>
        </Stack>
      </CardContent>
    </Card>
  );
}

interface DistributionItemProps {
  label: string;
  value: number;
  total: number;
  color: string;
}

function DistributionItem({
  label,
  value,
  total,
  color,
}: DistributionItemProps) {
  const percentage = total > 0 ? (value / total) * 100 : 0;

  return (
    <Box sx={{ mb: 2.5 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 0.8 }}
      >
        <Typography variant="body2" fontWeight={600}>
          {label}
        </Typography>

        <Typography variant="body2" fontWeight={700}>
          {value}
          <Typography
            component="span"
            variant="caption"
            color="text.secondary"
            sx={{ ml: 1 }}
          >
            {percentage.toFixed(0)}%
          </Typography>
        </Typography>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={percentage}
        sx={{
          height: 9,
          borderRadius: 5,
          bgcolor: "action.hover",
          "& .MuiLinearProgress-bar": {
            bgcolor: color,
            borderRadius: 5,
          },
        }}
      />
    </Box>
  );
}

export function Dashboard() {
  const theme = useTheme();

  const [data, setData] =
    useState<CompanyAnalyticsDashboardDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.getCompanyAnalyticsDashboard();
      setData(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível carregar os dados do Dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const panelSx = {
    height: "100%",
    borderRadius: 3,
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
  };

  if (loading && !data) {
    return (
      <Box
        sx={{
          minHeight: 400,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <CircularProgress />
        <Typography color="text.secondary">
          Carregando indicadores da empresa...
        </Typography>
      </Box>
    );
  }

  if (error && !data) {
    return (
      <Box sx={{ py: 4 }}>
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              startIcon={<Refresh />}
              onClick={loadDashboard}
            >
              Tentar novamente
            </Button>
          }
        >
          {error}
        </Alert>
      </Box>
    );
  }

  if (!data) return null;

  const metrics = [
    {
      title: "Total de vagas",
      value: data.totalJobs,
      subtitle: `${data.activeJobs} vagas atualmente ativas`,
      icon: <WorkOutline />,
      color: theme.palette.primary.main,
    },
    {
      title: "Candidatos cadastrados",
      value: data.totalCandidates,
      subtitle: "Candidatos vinculados às vagas da empresa",
      icon: <PeopleOutline />,
      color: "#00897b",
    },
    {
      title: "Análises realizadas",
      value: data.totalAnalyses,
      subtitle: "Avaliações de compatibilidade concluídas",
      icon: <AssessmentOutlined />,
      color: "#8e24aa",
    },
    {
      title: "Compatibilidade média",
      value:
        data.averageMatch !== null
          ? `${data.averageMatch.toFixed(1)}%`
          : "—",
      subtitle: "Média das análises realizadas",
      icon: <TrendingUp />,
      color: "#ef8c00",
    },
  ];

  const vacancyDistribution = [
    {
      label: "Ativas",
      value: data.activeJobs,
      color: "#16a085",
    },
    {
      label: "Pausadas",
      value: data.pausedJobs,
      color: "#ed9b27",
    },
    {
      label: "Fechadas",
      value: data.closedJobs,
      color: "#78909c",
    },
  ];

  const compatibilityDistribution = [
    {
      label: "80% a 100% — Alta",
      value: data.compatibilityBands.from_80_to_100,
      color: "#16a085",
    },
    {
      label: "60% a 79% — Boa",
      value: data.compatibilityBands.from_60_to_79,
      color: "#4b9bd5",
    },
    {
      label: "40% a 59% — Moderada",
      value: data.compatibilityBands.from_40_to_59,
      color: "#ed9b27",
    },
    {
      label: "Abaixo de 40% — Baixa",
      value: data.compatibilityBands.below_40,
      color: "#d65b65",
    },
  ];

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));

  return (
    <Box sx={{ pb: 4 }}>
      {/* Cabeçalho */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 3.5 }}
      >
        <Box>
          <Stack direction="row" alignItems="center" spacing={1}>
            <BusinessCenter
              sx={{ color: "primary.main", fontSize: 28 }}
            />
            <Typography variant="h4" fontWeight={800}>
              Dashboard
            </Typography>
          </Stack>

          <Typography color="text.secondary" sx={{ mt: 0.7 }}>
            Visão geral dos indicadores de recrutamento e seleção.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<Refresh />}
          onClick={loadDashboard}
          disabled={loading}
          sx={{ borderRadius: 2, whiteSpace: "nowrap" }}
        >
          Atualizar dados
        </Button>
      </Stack>

      {error && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Não foi possível atualizar os dados. Exibindo as últimas
          informações carregadas.
        </Alert>
      )}

      {loading && <LinearProgress sx={{ mb: 2, borderRadius: 2 }} />}

      {/* Indicadores principais */}
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: 2.5, mb: 3 }}>
        {metrics.map((metric) => (
          <Box key={metric.title}>
            <MetricCard {...metric} />
          </Box>
        ))}
      </Box>

      {/* Distribuições */}
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 2.5, mb: 3 }}>
        <Box>
          <Card sx={panelSx}>
            <CardContent sx={{ p: 3 }}>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 3 }}
              >
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    Distribuição de vagas
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Situação atual das oportunidades
                  </Typography>
                </Box>

                <Avatar
                  sx={{
                    bgcolor: "primary.main",
                    color: "#fff",
                    width: 40,
                    height: 40,
                  }}
                >
                  <WorkOutline />
                </Avatar>
              </Stack>

              <Typography
                variant="h3"
                fontWeight={800}
                sx={{ mb: 2.5 }}
              >
                {data.totalJobs}
                <Typography
                  component="span"
                  color="text.secondary"
                  variant="body2"
                  sx={{ ml: 1 }}
                >
                  vagas no total
                </Typography>
              </Typography>

              {vacancyDistribution.map((item) => (
                <DistributionItem
                  key={item.label}
                  {...item}
                  total={data.totalJobs}
                />
              ))}

              {data.totalJobs === 0 && (
                <Typography color="text.secondary" variant="body2">
                  Nenhuma vaga cadastrada até o momento.
                </Typography>
              )}
            </CardContent>
          </Card>
        </Box>

        <Box>
          <Card sx={panelSx}>
            <CardContent sx={{ p: 3 }}>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 3 }}
              >
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    Compatibilidade dos candidatos
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Distribuição por pontuação das análises
                  </Typography>
                </Box>

                <Avatar
                  sx={{
                    bgcolor: "#8e24aa",
                    color: "#fff",
                    width: 40,
                    height: 40,
                  }}
                >
                  <TrendingUp />
                </Avatar>
              </Stack>

              <Typography
                variant="h3"
                fontWeight={800}
                sx={{ mb: 2.5 }}
              >
                {data.totalAnalyses}
                <Typography
                  component="span"
                  color="text.secondary"
                  variant="body2"
                  sx={{ ml: 1 }}
                >
                  análises
                </Typography>
              </Typography>

              {compatibilityDistribution.map((item) => (
                <DistributionItem
                  key={item.label}
                  {...item}
                  total={data.totalAnalyses}
                />
              ))}

              {data.totalAnalyses === 0 && (
                <Typography color="text.secondary" variant="body2">
                  Ainda não existem análises de compatibilidade.
                </Typography>
              )}
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Atividades recentes */}
      <Card sx={panelSx}>
        <CardContent sx={{ p: 3 }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 2 }}
          >
            <Box>
              <Typography variant="h6" fontWeight={700}>
                Atividades recentes
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Últimos registros de candidatos e análises.
              </Typography>
            </Box>

            <Chip
              label={`${data.recentActivities.length} registros`}
              size="small"
              color="primary"
              variant="outlined"
            />
          </Stack>

          {data.recentActivities.length === 0 ? (
            <Box
              sx={{
                py: 5,
                textAlign: "center",
                color: "text.secondary",
              }}
            >
              <CheckCircleOutline
                sx={{ fontSize: 42, mb: 1, opacity: 0.5 }}
              />
              <Typography variant="body2">
                Nenhuma atividade registrada até o momento.
              </Typography>
            </Box>
          ) : (
            <Stack divider={<Divider flexItem />} spacing={0}>
              {data.recentActivities.map((activity, index) => (
                <Stack
                  key={`${activity.type}-${activity.createdAt}-${index}`}
                  direction="row"
                  alignItems="center"
                  spacing={2}
                  sx={{ py: 2 }}
                >
                  <Avatar
                    sx={{
                      bgcolor:
                        activity.type === "candidate"
                          ? "rgba(0,137,123,0.12)"
                          : "rgba(142,36,170,0.12)",
                      color:
                        activity.type === "candidate"
                          ? "#00897b"
                          : "#8e24aa",
                    }}
                  >
                    {activity.type === "candidate" ? (
                      <PersonAddAlt1 />
                    ) : (
                      <AnalyticsOutlined />
                    )}
                  </Avatar>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography fontWeight={700} variant="body2">
                      {activity.title}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      variant="body2"
                      sx={{
                        overflowWrap: "anywhere",
                        mt: 0.3,
                      }}
                    >
                      {activity.description}
                    </Typography>
                  </Box>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    {formatDate(activity.createdAt)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
