import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
  FormControl,
  MenuItem,
  Paper,
  Select,
  SelectChangeEvent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import {
  api,
  ApplicationCompanyDTO,
  ApplicationStatus,
} from '../../services/api';

const statusLabels: Record<ApplicationStatus, string> = {
  received: 'Recebida',
  in_review: 'Em análise',
  shortlisted: 'Pré-selecionado',
  interview: 'Entrevista',
  approved: 'Aprovado',
  rejected: 'Reprovado',
};

export const Applications: React.FC = () => {
  const [applications, setApplications] = useState<ApplicationCompanyDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadApplications = async () => {
      try {
        setError('');
        const data = await api.listCompanyApplications();
        setApplications(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível carregar as candidaturas.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadApplications();
  }, []);

  const handleStatusChange = async (
    applicationId: number,
    event: SelectChangeEvent<ApplicationStatus>
  ) => {
    const newStatus = event.target.value as ApplicationStatus;
    const current = applications.find((item) => item.id === applicationId);

    if (!current || current.status === newStatus) return;

    try {
      setUpdatingId(applicationId);
      setError('');

      const updated = await api.updateApplicationStatus(
        applicationId,
        newStatus
      );

      setApplications((previous) =>
        previous.map((item) =>
          item.id === applicationId ? updated : item
        )
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível atualizar o status da candidatura.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (value: string) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '-';

    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
        <AssignmentOutlinedIcon color="primary" sx={{ fontSize: 32 }} />
        <Box>
          <Typography variant="h4">Gestão de Candidaturas</Typography>
          <Typography color="text.secondary">
            Acompanhe os candidatos e atualize as etapas dos processos seletivos.
          </Typography>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      ) : applications.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            Nenhuma candidatura recebida
          </Typography>
          <Typography color="text.secondary">
            Quando candidatos se inscreverem nas suas vagas, eles aparecerão aqui.
          </Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Candidato</strong></TableCell>
                <TableCell><strong>Contato</strong></TableCell>
                <TableCell><strong>Vaga</strong></TableCell>
                <TableCell><strong>Data</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {applications.map((application) => (
                <TableRow key={application.id} hover>
                  <TableCell>
                    <Typography fontWeight={600}>
                      {application.candidateName}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2">
                      {application.candidateEmail}
                    </Typography>
                    {application.candidatePhone && (
                      <Typography variant="body2" color="text.secondary">
                        {application.candidatePhone}
                      </Typography>
                    )}
                  </TableCell>

                  <TableCell>{application.jobTitle}</TableCell>

                  <TableCell>
                    {formatDate(application.createdAt)}
                  </TableCell>

                  <TableCell>
                    <FormControl size="small" sx={{ minWidth: 160 }}>
                      <Select
                        value={application.status}
                        disabled={updatingId === application.id}
                        onChange={(event) =>
                          handleStatusChange(application.id, event)
                        }
                      >
                        {Object.entries(statusLabels).map(([value, label]) => (
                          <MenuItem key={value} value={value}>
                            {label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    {updatingId === application.id && (
                      <CircularProgress size={16} sx={{ ml: 1 }} />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};
