import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
      light: '#ff5983',
      dark: '#9a0036',
    },
    background: {
      default: '#fafafa',
      paper: '#ffffff',
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
      color: '#212121',
    },
    h6: {
      fontWeight: 500,
      color: '#212121',
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1976d2',
          color: '#ffffff',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          borderRadius: 12,
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500,
        },
        outlined: {
          borderColor: 'rgba(255,255,255,0.7)',
          color: '#ffffff',
          '&:hover': {
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderColor: '#ffffff',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    // ADICIONAR CONFIGURAÇÃO DO TEXTFIELD
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiInputBase-input': {
            color: '#000000 !important',  // Texto preto
            backgroundColor: '#ffffff',   // Fundo branco
          },
          '& .MuiInputBase-input::placeholder': {
            color: '#757575 !important',  // Placeholder cinza
            opacity: 1,
          },
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#ffffff',   // Fundo do campo
            '& fieldset': {
              borderColor: '#c4c4c4',    // Borda cinza
            },
            '&:hover fieldset': {
              borderColor: '#1976d2',    // Borda azul no hover
            },
            '&.Mui-focused fieldset': {
              borderColor: '#1976d2',    // Borda azul no focus
            },
          },
          '& .MuiInputLabel-root': {
            color: '#757575 !important', // Label cinza
            '&.Mui-focused': {
              color: '#1976d2 !important', // Label azul no focus
            },
          },
        },
      },
    },
    // CONFIGURAÇÃO ESPECÍFICA PARA MULTILINE
    MuiInputBase: {
      styleOverrides: {
        root: {
          '&.MuiOutlinedInput-root': {
            backgroundColor: '#ffffff !important',
            '& textarea': {
              color: '#000000 !important',  // Texto preto no textarea
              backgroundColor: '#ffffff !important',
            },
          },
        },
        input: {
          color: '#000000 !important',
          backgroundColor: '#ffffff !important',
        },
        inputMultiline: {
          color: '#000000 !important',
          backgroundColor: '#ffffff !important',
        },
      },
    },
  },
});
