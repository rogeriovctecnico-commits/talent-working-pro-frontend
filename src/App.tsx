import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Box, Container, Button, Typography } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import { Navigation } from './components/Common/Navigation';
import { JobList } from './components/JobManagement/JobList';
import { JobSelector } from './components/TalentAnalysis/JobSelector';
import { TalentAnalysis } from './components/TalentAnalysis/TalentAnalysis';
import { useJobs } from './hooks/useJobs';
import { useAuth } from './contexts/AuthContext';
import { AuthPage } from './components/Auth/AuthPage';
import { PlatformAdmin } from './components/Admin/PlatformAdmin';
import { Dashboard } from './components/Dashboard/Dashboard';
import { LandingPage } from './components/Landing/LandingPage';

// Tema com cores muito legíveis
const lightTheme = createTheme({
  palette: {
    mode: 'light',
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
      default: '#ffffff',
      paper: '#ffffff',
    },
    text: {
      primary: '#000000',
      secondary: '#424242',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    allVariants: {
      color: '#000000',
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1976d2 !important',
          color: '#ffffff !important',
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: '#000000',
        },
        h4: {
          color: '#000000',
          fontWeight: 600,
        },
        h6: {
          color: '#000000',
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff !important',
          border: '1px solid #e0e0e0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        contained: {
          backgroundColor: '#1976d2 !important',
          color: '#ffffff !important',
          '&:hover': {
            backgroundColor: '#1565c0 !important',
          },
        },
        outlined: {
          borderColor: 'rgba(255,255,255,0.7) !important',
          color: '#ffffff !important',
          '&:hover': {
            backgroundColor: 'rgba(255,255,255,0.1) !important',
            borderColor: '#ffffff !important',
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        standardInfo: {
          backgroundColor: '#e3f2fd !important',
          color: '#0d47a1 !important',
        },
        standardWarning: {
          backgroundColor: '#fff3e0 !important',
          color: '#e65100 !important',
        },
      },
    },
  },
});

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f48fb1',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0b0b0',
    },
  },
});

function App() {
  const { user, logout } = useAuth();
  const canManageJobs =
    user?.role === 'company_admin' || user?.role === 'recruiter';

  const [currentView, setCurrentView] = useState<'jobs' | 'analysis' | 'dashboard'>('jobs');
  const [darkMode, setDarkMode] = useState(false);
  const [platformAdminView, setPlatformAdminView] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register' | null>(null);

  const {
    jobs,
    createJob,
    updateJob,
    closeJob,
  } = useJobs(canManageJobs);

  const handleDarkModeToggle = () => {
    setDarkMode(!darkMode);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'jobs':
        return (
          <JobList
            jobs={jobs}
            onCreateJob={createJob}
            onUpdateJob={updateJob}
            onCloseJob={closeJob}
          />
        );
      
      case 'analysis':
        return (
          <Box>
            <JobSelector
              jobs={jobs}
              selectedJobId={selectedJobId}
              onJobSelect={setSelectedJobId}
            />
            {selectedJobId && <TalentAnalysis jobId={selectedJobId} />}
          </Box>
        );

      case 'dashboard':
        return <Dashboard />;
      
      default:
        return null;
    }
  };

  if (!user) {
    return (
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
          {authMode ? (
            <AuthPage
              initialMode={authMode}
              onBack={() => setAuthMode(null)}
            />
          ) : (
            <LandingPage
              onLogin={() => setAuthMode('login')}
              onRegister={() => setAuthMode('register')}
            />
          )}
        </Box>
      </ThemeProvider>
    );
  }

  if (platformAdminView && user.is_platform_admin) {
    return (
      <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
        <CssBaseline />
        <PlatformAdmin
          darkMode={darkMode}
          onDarkModeToggle={handleDarkModeToggle}
          onBack={() => setPlatformAdminView(false)}
          onLogout={logout}
        />
      </ThemeProvider>
    );
  }

  if (user.role === 'candidate') {
    return (
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <Container maxWidth="md" sx={{ py: 8 }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Área do Candidato
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Bem-vindo(a), {user.email}.
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
              Sua área de consulta de vagas e acompanhamento de candidaturas
              será disponibilizada nesta seção.
            </Typography>
            <Button variant="contained" onClick={logout}>
              Sair
            </Button>
          </Box>
        </Container>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: '#ffffff' }}>
        <Navigation
          currentView={currentView}
          onViewChange={setCurrentView}
          darkMode={darkMode}
          onDarkModeToggle={handleDarkModeToggle}
          onLogout={logout}
          isPlatformAdmin={user.is_platform_admin}
          onOpenPlatformAdmin={() => setPlatformAdminView(true)}
        />
        
        <Container maxWidth="xl" sx={{ py: 3 }}>
          {renderContent()}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
