import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Box, Container } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import { Navigation } from './components/Common/Navigation';
import { JobList } from './components/JobManagement/JobList';
import { JobSelector } from './components/TalentAnalysis/JobSelector';
import { useJobs } from './hooks/useJobs';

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
          color: '#000000 !important',
        },
        h4: {
          color: '#000000 !important',
          fontWeight: 600,
        },
        h6: {
          color: '#000000 !important',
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
  const [currentView, setCurrentView] = useState<'jobs' | 'analysis' | 'dashboard'>('jobs');
  const [darkMode, setDarkMode] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  
  const {
    jobs,
    createJob,
    updateJob,
    deleteJob,
  } = useJobs();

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
            onDeleteJob={deleteJob}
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
            
            {selectedJobId && (
              <Box sx={{ 
                mt: 3,
                p: 4, 
                textAlign: 'center', 
                bgcolor: '#ffffff', 
                borderRadius: 2,
                border: '2px dashed #1976d2',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{ color: '#000000', margin: '0 0 16px 0' }}>🚧 Em Desenvolvimento</h3>
                <p style={{ color: '#424242', margin: '0 0 16px 0' }}>
                  Componentes de análise de candidatos serão implementados aqui:
                </p>
                <ul style={{ 
                  textAlign: 'left', 
                  display: 'inline-block', 
                  color: '#424242',
                  margin: 0,
                  padding: '0 0 0 20px'
                }}>
                  <li>📄 Upload e análise de currículo</li>
                  <li>❓ Questionário dinâmico</li>
                  <li>📊 Cálculo de fit e recomendações</li>
                  <li>📈 Relatórios detalhados</li>
                </ul>
              </Box>
            )}
          </Box>
        );
      
      case 'dashboard':
        return (
          <Box sx={{ 
            p: 4, 
            textAlign: 'center', 
            bgcolor: '#ffffff', 
            borderRadius: 2,
            border: '2px dashed #dc004e',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ color: '#000000', margin: '0 0 16px 0' }}>📊 Dashboard</h3>
            <p style={{ color: '#424242', margin: '0 0 16px 0' }}>
              Métricas e relatórios gerais serão implementados aqui:
            </p>
            <ul style={{ 
              textAlign: 'left', 
              display: 'inline-block', 
              color: '#424242',
              margin: 0,
              padding: '0 0 0 20px'
            }}>
              <li>📈 Estatísticas de vagas</li>
              <li>👥 Análises de candidatos</li>
              <li>🎯 Taxa de conversão</li>
              <li>⏱️ Tempo médio de processo</li>
            </ul>
          </Box>
        );
      
      default:
        return null;
    }
  };

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: '#ffffff' }}>
        <Navigation
          currentView={currentView}
          onViewChange={setCurrentView}
          darkMode={darkMode}
          onDarkModeToggle={handleDarkModeToggle}
        />
        
        <Container maxWidth="xl" sx={{ py: 3 }}>
          {renderContent()}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
