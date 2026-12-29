import React, { useRef, useState } from 'react';
import {
  Box,
  Button,
  Typography,
  CircularProgress,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { api, CandidateDTO } from '../../services/api';

interface CVUploadProps {
  jobId: number;
  onUploaded?: (candidate: CandidateDTO) => void;
}

export const CVUpload: React.FC<CVUploadProps> = ({
  jobId,
  onUploaded,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [dragging, setDragging] = useState(false);

  const handleFile = async (file?: File) => {
    if (!file) return;

    const allowedExtensions = ['pdf', 'docx', 'txt'];
    const extension = file.name.split('.').pop()?.toLowerCase();

    if (!extension || !allowedExtensions.includes(extension)) {
      setMessage('Formato inválido. Envie PDF, DOCX ou TXT.');
      return;
    }

    try {
      setBusy(true);
      setMessage('');

      const candidate = await api.uploadCandidate(jobId, file);

      onUploaded?.(candidate);
      setMessage('Currículo enviado com sucesso!');
    } catch (error) {
      console.error('Erro no upload:', error);
      setMessage('Erro ao enviar currículo. Tente novamente.');
    } finally {
      setBusy(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <Box
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        handleFile(event.dataTransfer.files[0]);
      }}
      sx={{
        border: '2px dashed #1976d2',
        borderRadius: 2,
        padding: 4,
        textAlign: 'center',
        backgroundColor: dragging ? '#e3f2fd' : '#f8fbff',
        transition: 'background-color 0.2s',
        mb: 3,
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,.txt"
        hidden
        onChange={(event) => handleFile(event.target.files?.[0])}
      />

      <CloudUploadIcon
        sx={{ fontSize: 48, color: '#1976d2', mb: 1 }}
      />

      <Typography variant="h6" gutterBottom>
        Enviar currículo
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Arraste um currículo até aqui ou selecione um arquivo.
        <br />
        Formatos aceitos: PDF, DOCX e TXT.
      </Typography>

      <Button
        variant="contained"
        startIcon={
          busy ? <CircularProgress size={18} color="inherit" /> : <CloudUploadIcon />
        }
        disabled={busy}
        onClick={() => inputRef.current?.click()}
      >
        {busy ? 'Enviando...' : 'Selecionar currículo'}
      </Button>

      {message && (
        <Typography
          variant="body2"
          sx={{
            mt: 2,
            color: message.includes('sucesso') ? 'success.main' : 'error.main',
          }}
        >
          {message}
        </Typography>
      )}
    </Box>
  );
};
