import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Box, Container, Typography, Button, Alert, AppBar, Toolbar } from '@mui/material';
import { Work as WorkIcon, Analytics as AnalyticsIcon } from '@mui/icons-material';
import { theme } from './theme';
import { useJobs } from './hooks/useJobs';

function App() {
  const [currentView, setCurrentView] = useState<'jobs' | 'analysis'>('jobs');
  const { jobs, createJob, updateJob, deleteJob } = useJobs();

  const testCreateJob = () => {
    createJob({
      title: 'Desenvolvedor React Sênior',
      department: 'Tecnologia',
      level: 'senior',
      description: 'Desenvolvedor React com experiência em TypeScript e Material-UI',
      requiredSkills: [
        { name: 'React', level: 'avançado', mandatory: true, weight: 3 },
        { name: 'TypeScript', level: 'intermediário', mandatory: true, weight: 2 },
      ],
      desiredSkills: [
        { name: 'Material-UI', level: 'intermediário', mandatory: false, weight: 1 },
      ],
      questions: [
        {
          id: '1',
          text: 'Qual sua experiência com React Hooks?',
          type: 'scale',
          weight: 3,
          category: 'technical',
        }
      ],
      weights: {
        technical: 40,
        behavioral: 30,
        cultural: 20,
        experience: 10,
      },
      status: 'active',
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
        {/* Header */}
        <AppBar position="static" elevation={0} sx={{ bgcolor: '#1976d2' }}>
          <Toolbar>
            <AnalyticsIcon sx={{ mr: 1, fontSize: 32, color: '#ffffff' }} />
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                flexGrow: 1, 
                fontWeight: 'bold',
                color: '#ffffff'  // FORÇAR BRANCO
              }}
            >
              TalentAnalyzer PRO
            </Typography>
            
            <Button
              startIcon={<WorkIcon sx={{ color: '#ffffff' }} />}
              onClick={() => setCurrentView('jobs')}
              variant={currentView === 'jobs' ? 'outlined' : 'text'}
              sx={{ 
                mr: 1, 
                color: '#ffffff',  // FORÇAR BRANCO
                borderColor: '#ffffff',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                }
              }}
            >
              Vagas
            </Button>
            
            <Button
              startIcon={<AnalyticsIcon sx={{ color: '#ffffff' }} />}
              onClick={() => setCurrentView('analysis')}
              variant={currentView === 'analysis' ? 'outlined' : 'text'}
              sx={{ 
                color: '#ffffff',  // FORÇAR BRANCO
                borderColor: '#ffffff',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                }
              }}
            >
              Análise
            </Button>
          </Toolbar>
        </AppBar>
        
        {/* Conteúdo */}
        <Container maxWidth="xl" sx={{ py: 3 }}>
          {currentView === 'jobs' && (
            <Box>
              <Typography 
                variant="h4" 
                component="h1" 
                gutterBottom
                sx={{ color: '#212121' }}  // FORÇAR PRETO
              >
                🎯 Gestão de Vagas
              </Typography>
              
              {jobs.length === 0 ? (
                <Alert severity="info" sx={{ mb: 3 }}>
                  <Typography sx={{ color: '#0277bd' }}>
                    Nenhuma vaga cadastrada. Crie sua primeira vaga!
                  </Typography>
                </Alert>
              ) : (
                <Alert severity="success" sx={{ mb: 3 }}>
                  <Typography sx={{ color: '#2e7d32' }}>
                    {jobs.length} vaga(s) cadastrada(s)
                  </Typography>
                </Alert>
              )}
              
              <Button 
                variant="contained" 
                onClick={testCreateJob}
                sx={{ 
                  mb: 3,
                  bgcolor: '#1976d2',
                  color: '#ffffff',
                  '&:hover': {
                    bgcolor: '#1565c0'
                  }
                }}
                startIcon={<WorkIcon />}
              >
                Criar Vaga de Exemplo
              </Button>
              
              {/* Lista simples de vagas */}
              {jobs.map((job) => (
                <Box 
                  key={job.id} 
                  sx={{ 
                    p: 3, 
                    mb: 2, 
                    bgcolor: '#ffffff',  // FUNDO BRANCO
                    borderRadius: 2,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    border: '1px solid #e0e0e0'
                  }}
                >
                  <Typography 
                    variant="h6" 
                    sx={{ color: '#212121', fontWeight: 'bold' }}  // PRETO
                  >
                    {job.title}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: '#757575', mb: 1 }}  // CINZA
                  >
                    {job.department} • {job.level} • {job.status}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    sx={{ mt: 1, color: '#424242' }}  // CINZA ESCURO
                  >
                    {job.description}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ color: '#9e9e9e', display: 'block', mt: 1 }}  // CINZA CLARO
                  >
                    Criada em: {job.createdAt.toLocaleDateString('pt-BR')}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
          
          {currentView === 'analysis' && (
            <Box>
              <Typography 
                variant="h4" 
                component="h1" 
                gutterBottom
                sx={{ color: '#212121' }}  // FORÇAR PRETO
              >
                📊 Análise de Talentos
              </Typography>
              
              {jobs.filter(job => job.status === 'active').length === 0 ? (
                <Alert severity="warning">
                  <Typography sx={{ color: '#f57c00' }}>
                    Nenhuma vaga ativa encontrada. Crie uma vaga primeiro!
                  </Typography>
                </Alert>
              ) : (
                <Alert severity="info">
                  <Typography sx={{ color: '#0277bd' }}>
                    {jobs.filter(job => job.status === 'active').length} vaga(s) ativa(s) disponível(eis) para análise
                  </Typography>
                </Alert>
              )}
            </Box>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
