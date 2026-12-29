import React, { useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Collapse,
  Divider,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';

import {
  Assessment as AssessmentIcon,
  Delete as DeleteIcon,
  History as HistoryIcon,
  CheckCircle as CheckCircleIcon,
  AutoAwesome as AutoAwesomeIcon,
  Person as PersonIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';

import { CVUpload } from './CVUpload';
import { useCandidates } from '../../hooks/useCandidates';
import {
  api,
  CandidateDTO,
  MatchResultDTO,
  SkillDTO,
} from '../../services/api';

interface TalentAnalysisProps {
  jobId: string | null;
}

const formatDate = (date: string) =>
  new Date(date).toLocaleString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

const getCompatibility = (percentage: number) => {
  if (percentage >= 90) {
    return {
      label: 'Excelente correspondência',
      description: 'Alta correspondência entre as habilidades identificadas e os requisitos da vaga.',
      color: '#15803d',
      background: '#dcfce7',
    };
  }

  if (percentage >= 70) {
    return {
      label: 'Boa correspondência',
      description: 'Boa parte das habilidades solicitadas foi identificada.',
      color: '#2563eb',
      background: '#dbeafe',
    };
  }

  if (percentage >= 50) {
    return {
      label: 'Correspondência moderada',
      description: 'Alguns requisitos foram identificados. Existem pontos que merecem avaliação.',
      color: '#d97706',
      background: '#fef3c7',
    };
  }

  return {
    label: 'Baixa correspondência',
    description: 'Poucas habilidades solicitadas foram identificadas no currículo.',
    color: '#dc2626',
    background: '#fee2e2',
  };
};

const MetricCard: React.FC<{
  title: string;
  value: string;
  subtitle: string;
  color: string;
  icon: React.ReactNode;
}> = ({ title, value, subtitle, color, icon }) => (
  <Card
    elevation={0}
    sx={{
      height: '100%',
      border: '1px solid #e5e7eb',
      borderRadius: 3,
      background: '#ffffff',
    }}
  >
    <CardContent sx={{ p: 2.5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="body2" color="text.secondary" fontWeight={600}>
          {title}
        </Typography>
        <Avatar
          sx={{
            width: 38,
            height: 38,
            bgcolor: `${color}15`,
            color,
          }}
        >
          {icon}
        </Avatar>
      </Stack>

      <Typography
        variant="h4"
        fontWeight={800}
        sx={{ color: '#172554', mt: 1.5 }}
      >
        {value}
      </Typography>

      <Typography variant="caption" color="text.secondary">
        {subtitle}
      </Typography>
    </CardContent>
  </Card>
);

const SkillSection: React.FC<{
  title: string;
  description: string;
  skills: SkillDTO[];
  color: 'success' | 'error' | 'info';
  emptyMessage: string;
}> = ({ title, description, skills, color, emptyMessage }) => {
  const palette = {
    success: {
      main: '#15803d',
      background: '#f0fdf4',
      border: '#bbf7d0',
    },
    error: {
      main: '#c2410c',
      background: '#fff7ed',
      border: '#fed7aa',
    },
    info: {
      main: '#1d4ed8',
      background: '#eff6ff',
      border: '#bfdbfe',
    },
  }[color];

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        border: '1px solid #e5e7eb',
        borderRadius: 3,
        height: '100%',
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
        <Box
          sx={{
            width: 9,
            height: 9,
            borderRadius: '50%',
            bgcolor: palette.main,
          }}
        />
        <Typography fontWeight={700} color="#172554">
          {title}
        </Typography>
        <Chip
          label={skills.length}
          size="small"
          sx={{
            ml: 'auto !important',
            bgcolor: palette.background,
            color: palette.main,
            fontWeight: 700,
          }}
        />
      </Stack>

      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', mb: 2 }}
      >
        {description}
      </Typography>

      {skills.length > 0 ? (
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {skills.map((skill, index) => (
            <Chip
              key={`${skill.name}-${index}`}
              label={skill.name}
              size="small"
              sx={{
                bgcolor: palette.background,
                color: palette.main,
                border: `1px solid ${palette.border}`,
                fontWeight: 600,
              }}
            />
          ))}
        </Stack>
      ) : (
        <Typography variant="body2" color="text.secondary">
          {emptyMessage}
        </Typography>
      )}
    </Paper>
  );
};

export const TalentAnalysis: React.FC<TalentAnalysisProps> = ({ jobId }) => {
  const {
    candidates,
    loading,
    error,
    addLocal,
    remove,
  } = useCandidates(jobId);

  const [results, setResults] = useState<Record<number, MatchResultDTO>>({});
  const [histories, setHistories] = useState<Record<number, MatchResultDTO[]>>({});
  const [analyzingId, setAnalyzingId] = useState<number | null>(null);
  const [historyLoadingId, setHistoryLoadingId] = useState<number | null>(null);
  const [deletingAnalysisId, setDeletingAnalysisId] = useState<number | null>(null);
  const [expandedHistory, setExpandedHistory] = useState<number | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const handleDelete = async (candidate: CandidateDTO) => {
    const confirmed = window.confirm(
      `Deseja realmente excluir o currículo de ${candidate.name || 'este candidato'}?`
    );

    if (!confirmed) return;

    try {
      await remove(candidate.id);

      setResults((prev) => {
        const next = { ...prev };
        delete next[candidate.id];
        return next;
      });

      setHistories((prev) => {
        const next = { ...prev };
        delete next[candidate.id];
        return next;
      });
    } catch (err) {
      console.error('Erro ao excluir candidato:', err);
      window.alert('Não foi possível excluir o candidato.');
    }
  };

  const handleAnalyze = async (candidate: CandidateDTO) => {
    if (!jobId) return;

    setAnalyzingId(candidate.id);
    setAnalysisError(null);

    try {
      const result = await api.analyzeCandidate(
        Number(jobId),
        candidate.id
      );

      setResults((prev) => ({
        ...prev,
        [candidate.id]: result,
      }));
    } catch (err) {
      console.error('Erro ao analisar currículo:', err);
      setAnalysisError(
        err instanceof Error
          ? err.message
          : 'Não foi possível analisar o currículo.'
      );
    } finally {
      setAnalyzingId(null);
    }
  };

  const handleHistory = async (candidate: CandidateDTO) => {
    if (!jobId) return;

    if (expandedHistory === candidate.id) {
      setExpandedHistory(null);
      return;
    }

    setHistoryLoadingId(candidate.id);
    setAnalysisError(null);

    try {
      const history = await api.listCandidateAnalyses(
        Number(jobId),
        candidate.id
      );

      setHistories((prev) => ({
        ...prev,
        [candidate.id]: history,
      }));

      setExpandedHistory(candidate.id);
    } catch (err) {
      console.error('Erro ao consultar histórico:', err);
      setAnalysisError(
        err instanceof Error
          ? err.message
          : 'Não foi possível consultar o histórico.'
      );
    } finally {
      setHistoryLoadingId(null);
    }
  };

  const handleDeleteAnalysis = async (
    candidateId: number,
    analysisId: number
  ) => {
    if (!jobId) return;

    const confirmed = window.confirm(
      "Deseja realmente excluir esta análise? Esta ação não poderá ser desfeita."
    );

    if (!confirmed) return;

    setDeletingAnalysisId(analysisId);
    setAnalysisError(null);

    try {
      await api.deleteCandidateAnalysis(
        Number(jobId),
        candidateId,
        analysisId
      );

      const remaining = (histories[candidateId] || []).filter(
        (item) => item.id !== analysisId
      );

      setHistories((prev) => ({
        ...prev,
        [candidateId]: remaining,
      }));

      setResults((prev) => {
        const current = prev[candidateId];

        if (!current || current.id !== analysisId) {
          return prev;
        }

        const next = { ...prev };

        if (remaining.length > 0) {
          next[candidateId] = remaining[0];
        } else {
          delete next[candidateId];
        }

        return next;
      });
    } catch (err) {
      console.error("Erro ao excluir análise:", err);
      setAnalysisError(
        err instanceof Error
          ? err.message
          : "Não foi possível excluir a análise."
      );
    } finally {
      setDeletingAnalysisId(null);
    }
  };

  const renderResult = (result: MatchResultDTO) => {
    const percentage = Math.min(
      100,
      Math.max(0, result.matchPercentage || 0)
    );

    const compatibility = getCompatibility(percentage);

    const requiredProgress = result.totalRequiredCount > 0
      ? (result.matchedRequiredCount / result.totalRequiredCount) * 100
      : 0;

    const desiredProgress = result.totalDesiredCount > 0
      ? (result.matchedDesiredCount / result.totalDesiredCount) * 100
      : 0;

    const totalSkills =
      result.matched.length +
      result.missing.length +
      result.extra.length;

    return (
      <Card
        elevation={0}
        sx={{
          mt: 3,
          border: '1px solid #dbe3ef',
          borderRadius: 4,
          overflow: 'hidden',
          background: '#ffffff',
        }}
      >
        {/* Cabeçalho do relatório */}
        <Box
          sx={{
            px: { xs: 2, md: 3 },
            py: 2.5,
            background: '#172554',
            color: '#ffffff',
          }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ sm: 'center' }}
            spacing={1}
          >
            <Box>
              <Stack direction="row" alignItems="center" spacing={1}>
                <AssessmentIcon />
                <Typography fontWeight={700} color="#ffffff">
                  RELATÓRIO DE COMPATIBILIDADE
                </Typography>
              </Stack>

              <Typography
                variant="caption"
                sx={{ color: '#cbd5e1', mt: 0.5, display: 'block' }}
              >
                Análise automatizada de habilidades
              </Typography>
            </Box>

            <Chip
              label={`Algoritmo ${result.algorithmVersion}`}
              size="small"
              sx={{
                color: '#ffffff',
                border: '1px solid #64748b',
                bgcolor: '#263b69',
              }}
            />
          </Stack>
        </Box>

        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          {/* Indicador principal */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, md: 3 },
              borderRadius: 3,
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
            }}
          >
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              alignItems="center"
              spacing={3}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: 172,
                  height: 172,
                  flexShrink: 0,
                  borderRadius: '50%',
                  background: `conic-gradient(${compatibility.color} ${percentage * 3.6}deg, #e2e8f0 ${percentage * 3.6}deg)`,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Box
                  sx={{
                    width: 145,
                    height: 145,
                    borderRadius: '50%',
                    bgcolor: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography
                    variant="h3"
                    fontWeight={800}
                    sx={{
                      color: compatibility.color,
                      letterSpacing: '-1.5px',
                    }}
                  >
                    {percentage.toFixed(2)}%
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    Compatibilidade
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
                <Chip
                  icon={<TrendingUpIcon />}
                  label={compatibility.label}
                  sx={{
                    mb: 1.5,
                    bgcolor: compatibility.background,
                    color: compatibility.color,
                    fontWeight: 700,
                    '& .MuiChip-icon': { color: compatibility.color },
                  }}
                />

                <Typography
                  variant="h5"
                  fontWeight={800}
                  sx={{ color: '#172554', mb: 1 }}
                >
                  Resultado da análise
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ maxWidth: 480, lineHeight: 1.7 }}
                >
                  {compatibility.description}
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: 'block', mt: 2 }}
                >
                  Análise registrada em {formatDate(result.createdAt)}
                </Typography>
              </Box>
            </Stack>
          </Paper>

          {/* Indicadores */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                lg: 'repeat(4, 1fr)',
              },
              gap: 2,
              mt: 3,
            }}
          >
            <MetricCard
              title="Requisitos obrigatórios"
              value={`${result.matchedRequiredCount}/${result.totalRequiredCount}`}
              subtitle="Identificados no currículo"
              color="#15803d"
              icon={<CheckCircleIcon />}
            />

            <MetricCard
              title="Requisitos desejáveis"
              value={`${result.matchedDesiredCount}/${result.totalDesiredCount}`}
              subtitle="Identificados no currículo"
              color="#2563eb"
              icon={<AutoAwesomeIcon />}
            />

            <MetricCard
              title="Habilidades identificadas"
              value={String(result.matched.length)}
              subtitle="Correspondentes aos requisitos"
              color="#0d9488"
              icon={<AssessmentIcon />}
            />

            <MetricCard
              title="Habilidades adicionais"
              value={String(result.extra.length)}
              subtitle="Além dos requisitos avaliados"
              color="#7c3aed"
              icon={<TrendingUpIcon />}
            />
          </Box>

          {/* Atendimento dos requisitos */}
          <Box sx={{ mt: 4 }}>
            <Typography
              variant="h6"
              fontWeight={800}
              sx={{ color: '#172554', mb: 2 }}
            >
              Atendimento dos requisitos
            </Typography>

            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                border: '1px solid #e5e7eb',
                borderRadius: 3,
              }}
            >
              <Box sx={{ mb: 3 }}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 1 }}
                >
                  <Typography fontWeight={700} color="#334155">
                    Habilidades obrigatórias
                  </Typography>

                  <Typography fontWeight={800} color="#15803d">
                    {result.matchedRequiredCount}/{result.totalRequiredCount}
                  </Typography>
                </Stack>

                <LinearProgress
                  variant="determinate"
                  value={requiredProgress}
                  color="success"
                  sx={{
                    height: 11,
                    borderRadius: 10,
                    bgcolor: '#dcfce7',
                  }}
                />
              </Box>

              <Box>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 1 }}
                >
                  <Typography fontWeight={700} color="#334155">
                    Habilidades desejáveis
                  </Typography>

                  <Typography fontWeight={800} color="#2563eb">
                    {result.matchedDesiredCount}/{result.totalDesiredCount}
                  </Typography>
                </Stack>

                <LinearProgress
                  variant="determinate"
                  value={desiredProgress}
                  color="primary"
                  sx={{
                    height: 11,
                    borderRadius: 10,
                    bgcolor: '#dbeafe',
                  }}
                />
              </Box>
            </Paper>
          </Box>

          {/* Habilidades */}
          <Box sx={{ mt: 4 }}>
            <Typography
              variant="h6"
              fontWeight={800}
              sx={{ color: '#172554', mb: 0.5 }}
            >
              Mapeamento de habilidades
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              Comparação entre os requisitos da vaga e as habilidades extraídas do currículo.
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  md: 'repeat(2, 1fr)',
                },
                gap: 2,
              }}
            >
              <SkillSection
                title="Habilidades correspondentes"
                description="Habilidades exigidas identificadas no currículo."
                skills={result.matched}
                color="success"
                emptyMessage="Nenhuma correspondência identificada."
              />

              <SkillSection
                title="Requisitos não identificados"
                description="Habilidades exigidas pela vaga que não foram encontradas."
                skills={result.missing}
                color="error"
                emptyMessage="Todos os requisitos obrigatórios foram identificados."
              />

              <Box sx={{ gridColumn: { md: '1 / -1' } }}>
                <SkillSection
                  title="Habilidades adicionais"
                  description="Outras habilidades identificadas no currículo, além das correspondências."
                  skills={result.extra}
                  color="info"
                  emptyMessage="Nenhuma habilidade adicional identificada."
                />
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Nota técnica */}
          <Alert
            severity="info"
            icon={<AssessmentIcon />}
            sx={{
              borderRadius: 2,
              alignItems: 'flex-start',
              '& .MuiAlert-message': { lineHeight: 1.7 },
            }}
          >
            <Typography fontWeight={700} sx={{ mb: 0.5 }}>
              Observação metodológica
            </Typography>

            <Typography variant="body2">
              Esta análise considera a presença das habilidades extraídas do currículo
              em comparação com os requisitos cadastrados para a vaga. Ela não comprova
              nível de proficiência, experiência prática ou competência profissional.
              O resultado deve apoiar a avaliação do recrutador, não substituir a
              análise humana nem determinar isoladamente uma decisão de contratação.
            </Typography>
          </Alert>

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mt: 2 }}
          >
            <Typography variant="caption" color="text.secondary">
              {totalSkills} habilidades classificadas
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Versão {result.algorithmVersion}
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    );
  };

  if (!jobId) return null;

  return (
    <Box sx={{ mt: 3 }}>
      {/* Cabeçalho da área */}
      <Box sx={{ mb: 3 }}>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              bgcolor: '#172554',
            }}
          >
            <AssessmentIcon />
          </Avatar>

          <Box>
            <Typography
              variant="h5"
              fontWeight={800}
              sx={{ color: '#172554' }}
            >
              Análise de Talentos
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Gestão de currículos e compatibilidade profissional
            </Typography>
          </Box>
        </Stack>
      </Box>

      <CVUpload
        jobId={Number(jobId)}
        onUploaded={addLocal}
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {String(error)}
        </Alert>
      )}

      {analysisError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {analysisError}
        </Alert>
      )}

      {!loading && !error && candidates.length === 0 && (
        <Paper
          elevation={0}
          sx={{
            p: 5,
            textAlign: 'center',
            border: '1px dashed #cbd5e1',
            borderRadius: 3,
          }}
        >
          <PersonIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1 }} />

          <Typography variant="h6" fontWeight={700} color="#172554">
            Nenhum candidato cadastrado
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Envie um currículo para iniciar a análise de compatibilidade.
          </Typography>
        </Paper>
      )}

      {!loading && candidates.length > 0 && (
        <Box>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 2 }}
          >
            <Box>
              <Typography variant="h6" fontWeight={800} color="#172554">
                Candidatos cadastrados
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {candidates.length} currículo(s) disponível(is) para análise
              </Typography>
            </Box>

            <Chip
              label={`${candidates.length} candidato(s)`}
              color="primary"
              variant="outlined"
            />
          </Stack>

          <Stack spacing={2}>
            {candidates.map((candidate) => {
              const skills = candidate.skills || [];
              const visibleSkills = skills.slice(0, 8);
              const remainingSkills = skills.length - visibleSkills.length;
              const result = results[candidate.id];

              return (
                <Card
                  key={candidate.id}
                  elevation={0}
                  sx={{
                    border: '1px solid #e2e8f0',
                    borderRadius: 3,
                    overflow: 'hidden',
                  }}
                >
                  <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      justifyContent="space-between"
                      alignItems={{ sm: 'flex-start' }}
                      spacing={2}
                    >
                      <Stack direction="row" spacing={2} sx={{ minWidth: 0 }}>
                        <Avatar
                          sx={{
                            width: 52,
                            height: 52,
                            bgcolor: '#dbeafe',
                            color: '#1d4ed8',
                            fontWeight: 800,
                          }}
                        >
                          {(candidate.name || 'C').charAt(0).toUpperCase()}
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            variant="h6"
                            fontWeight={800}
                            color="#172554"
                          >
                            {candidate.name || 'Nome não identificado'}
                          </Typography>

                          <Typography variant="body2" color="text.secondary">
                            {candidate.email || 'E-mail não identificado'}
                          </Typography>

                          <Typography variant="body2" color="text.secondary">
                            {candidate.phone || 'Telefone não identificado'}
                          </Typography>

                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: 'block', mt: 0.5 }}
                          >
                            Currículo: {candidate.resumeFilename}
                          </Typography>
                        </Box>
                      </Stack>

                      <IconButton
                        color="error"
                        aria-label={`Excluir ${candidate.name}`}
                        onClick={() => handleDelete(candidate)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Typography
                      variant="subtitle2"
                      fontWeight={700}
                      color="#334155"
                      sx={{ mb: 1 }}
                    >
                      Habilidades extraídas do currículo ({skills.length})
                    </Typography>

                    <Stack direction="row" flexWrap="wrap" gap={0.8}>
                      {visibleSkills.map((skill, index) => (
                        <Chip
                          key={`${skill}-${index}`}
                          label={skill}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderColor: '#bfdbfe',
                            color: '#1d4ed8',
                            bgcolor: '#eff6ff',
                          }}
                        />
                      ))}

                      {remainingSkills > 0 && (
                        <Chip
                          label={`+${remainingSkills} outras`}
                          size="small"
                          variant="outlined"
                        />
                      )}

                      {skills.length === 0 && (
                        <Typography variant="body2" color="text.secondary">
                          Nenhuma habilidade identificada.
                        </Typography>
                      )}
                    </Stack>

                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={1.5}
                      sx={{ mt: 2.5 }}
                    >
                      <Button
                        variant="contained"
                        startIcon={
                          analyzingId === candidate.id
                            ? <CircularProgress size={16} color="inherit" />
                            : <AssessmentIcon />
                        }
                        disabled={analyzingId !== null}
                        onClick={() => handleAnalyze(candidate)}
                        sx={{
                          bgcolor: '#172554',
                          '&:hover': { bgcolor: '#263b69' },
                          borderRadius: 2,
                          textTransform: 'none',
                          fontWeight: 700,
                        }}
                      >
                        {analyzingId === candidate.id
                          ? 'Analisando currículo...'
                          : 'Analisar currículo'}
                      </Button>

                      <Button
                        variant="outlined"
                        startIcon={
                          historyLoadingId === candidate.id
                            ? <CircularProgress size={16} />
                            : <HistoryIcon />
                        }
                        disabled={historyLoadingId !== null}
                        onClick={() => handleHistory(candidate)}
                        sx={{
                          borderRadius: 2,
                          textTransform: 'none',
                          fontWeight: 700,
                        }}
                      >
                        {expandedHistory === candidate.id
                          ? 'Ocultar histórico'
                          : 'Histórico de análises'}
                      </Button>
                    </Stack>

                    {result && renderResult(result)}

                    <Collapse
                      in={expandedHistory === candidate.id}
                      timeout="auto"
                      unmountOnExit
                    >
                      <Box sx={{ mt: 3 }}>
                        <Divider sx={{ mb: 2 }} />

                        <Typography
                          variant="h6"
                          fontWeight={800}
                          color="#172554"
                          sx={{ mb: 2 }}
                        >
                          Histórico de análises
                        </Typography>

                        {histories[candidate.id]?.length ? (
                          <Stack spacing={1.5}>
                            {histories[candidate.id].map((item, index) => {
                              const compatibility = getCompatibility(
                                item.matchPercentage
                              );

                              return (
                                <Paper
                                  key={item.id}
                                  elevation={0}
                                  sx={{
                                    p: 2,
                                    border: '1px solid #e2e8f0',
                                    borderRadius: 2,
                                  }}
                                >
                                  <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    spacing={2}
                                  >
                                    <Box>
                                      <Typography fontWeight={700} color="#172554">
                                        Análise #{histories[candidate.id].length - index}
                                      </Typography>

                                      <Typography
                                        variant="caption"
                                        color="text.secondary"
                                      >
                                        {formatDate(item.createdAt)}
                                      </Typography>
                                    </Box>

                                    <Box sx={{ textAlign: 'right' }}>
                                      <Typography
                                        variant="h6"
                                        fontWeight={800}
                                        color={compatibility.color}
                                      >
                                        {item.matchPercentage.toFixed(2)}%
                                      </Typography>

                                      <Typography
                                        variant="caption"
                                        color="text.secondary"
                                      >
                                        {item.matchedRequiredCount}/
                                        {item.totalRequiredCount} obrigatórias
                                      </Typography>
                                    </Box>

                                    <IconButton
                                      color="error"
                                      aria-label={`Excluir análise ${item.id}`}
                                      title="Excluir esta análise"
                                      disabled={deletingAnalysisId !== null}
                                      onClick={() =>
                                        handleDeleteAnalysis(candidate.id, item.id)
                                      }
                                    >
                                      {deletingAnalysisId === item.id
                                        ? <CircularProgress size={20} />
                                        : <DeleteIcon />}
                                    </IconButton>
                                  </Stack>

                                  <LinearProgress
                                    variant="determinate"
                                    value={Math.min(
                                      100,
                                      Math.max(0, item.matchPercentage)
                                    )}
                                    sx={{
                                      mt: 1.5,
                                      height: 7,
                                      borderRadius: 5,
                                      bgcolor: '#e2e8f0',
                                      '& .MuiLinearProgress-bar': {
                                        bgcolor: compatibility.color,
                                      },
                                    }}
                                  />

                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ display: 'block', mt: 1 }}
                                  >
                                    Algoritmo {item.algorithmVersion}
                                  </Typography>
                                </Paper>
                              );
                            })}
                          </Stack>
                        ) : (
                          <Alert severity="info">
                            Nenhuma análise registrada para este candidato.
                          </Alert>
                        )}
                      </Box>
                    </Collapse>
                  </CardContent>
                </Card>
              );
            })}
          </Stack>
        </Box>
      )}
    </Box>
  );
};
