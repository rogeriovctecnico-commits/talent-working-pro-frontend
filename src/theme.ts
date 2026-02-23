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
      default: '#fafafa',  // Fundo mais claro
      paper: '#ffffff',
    },
    text: {
      primary: '#212121',    // Texto escuro
      secondary: '#757575',  // Texto secundário
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
      color: '#212121',  // Forçar cor escura nos títulos
    },
    h6: {
      fontWeight: 500,
      color: '#212121',  // Forçar cor escura nos subtítulos
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1976d2',  // Azul do header
          color: '#ffffff',            // Texto branco no header
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          borderRadius: 12,
          backgroundColor: '#ffffff',  // Fundo branco nos cards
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
          borderColor: 'rgba(255,255,255,0.7)',  // Borda mais visível
          color: '#ffffff',                       // Texto branco nos botões outlined do header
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
  },
});
