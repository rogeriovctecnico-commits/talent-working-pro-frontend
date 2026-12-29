import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useAuth } from "../../contexts/AuthContext";
import { api } from "../../services/api";

interface AuthPageProps {
  initialMode?: "login" | "register";
  onBack?: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  initialMode = "login",
  onBack,
}) => {
  const { login } = useAuth();

  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const getErrorMessage = (err: unknown): string => {
    if (!(err instanceof Error)) return "Ocorreu um erro inesperado.";

    const response = err.message.match(/API \d+: (.*)/s);
    if (response) {
      try {
        const parsed = JSON.parse(response[1]);
        return typeof parsed.detail === "string"
          ? parsed.detail
          : "Não foi possível concluir a operação.";
      } catch {
        return response[1];
      }
    }

    return err.message;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    resetMessages();
    setLoading(true);

    try {
      if (mode === "login") {
        await login(email.trim(), password);
        return;
      }

      await api.registerCandidate({
        email: email.trim(),
        password,
        fullName: name.trim(),
        phone: phone.trim() || undefined,
        city: city.trim() || undefined,
        state: state.trim().toUpperCase() || undefined,
      });

      setSuccess(
        "Cadastro realizado! Verifique seu e-mail e clique no link de confirmação antes de fazer login."
      );
      setMode("login");
      setPassword("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const changeMode = (nextMode: "login" | "register") => {
    setMode(nextMode);
    resetMessages();
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 8 } }}>
      <Paper elevation={4} sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}>
        {onBack && (
          <Button
            onClick={onBack}
            sx={{ mb: 2 }}
          >
            Voltar à apresentação
          </Button>
        )}

        <Box textAlign="center" mb={4}>
          <Typography variant="h4" fontWeight={700} color="primary">
            Talent Working Pro
          </Typography>
          <Typography color="text.secondary" mt={1}>
            Plataforma de recrutamento e análise de talentos
          </Typography>
        </Box>

        <Box display="flex" gap={1} mb={3}>
          <Button
            fullWidth
            variant={mode === "login" ? "contained" : "outlined"}
            onClick={() => changeMode("login")}
          >
            Entrar
          </Button>
          <Button
            fullWidth
            variant={mode === "register" ? "contained" : "outlined"}
            onClick={() => changeMode("register")}
            sx={{
              borderColor: '#1976d2 !important',
              color: '#1976d2 !important',
              '&:hover': {
                borderColor: '#1565c0 !important',
                backgroundColor: 'rgba(25, 118, 210, 0.06)',
              },
            }}
          >
            Criar conta
          </Button>
        </Box>

        <Typography variant="h6" mb={2}>
          {mode === "login" ? "Acesse sua conta" : "Criar nova conta"}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <>
              <TextField
                fullWidth
                required
                label="Nome completo"
                value={name}
                onChange={(event) => setName(event.target.value)}
                margin="normal"
                inputProps={{ maxLength: 200 }}
              />

              <TextField
                fullWidth
                label="Telefone"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                margin="normal"
                inputProps={{ maxLength: 50 }}
              />

              <TextField
                fullWidth
                label="Cidade"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                margin="normal"
                inputProps={{ maxLength: 100 }}
              />

              <TextField
                fullWidth
                label="UF"
                value={state}
                onChange={(event) => setState(event.target.value.slice(0, 2))}
                margin="normal"
                inputProps={{ maxLength: 2 }}
              />
            </>
          )}

          <TextField
            fullWidth
            required
            type="email"
            label="E-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            margin="normal"
            autoComplete="email"
          />

          <TextField
            fullWidth
            required
            type="password"
            label="Senha"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            margin="normal"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            inputProps={{
              minLength: mode === "register" ? 8 : 1,
              maxLength: 128,
            }}
            helperText={
              mode === "register"
                ? "A senha deve ter pelo menos 8 caracteres."
                : undefined
            }
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            sx={{ mt: 3, py: 1.4 }}
          >
            {loading
              ? "Aguarde..."
              : mode === "login"
                ? "Entrar na plataforma"
                : "Finalizar cadastro"}
          </Button>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          textAlign="center"
          mt={3}
        >
          {mode === "login"
            ? "Ainda não tem conta? Selecione Criar conta."
            : "Após o cadastro, será necessário confirmar seu e-mail."}
        </Typography>
      </Paper>
    </Container>
  );
};
