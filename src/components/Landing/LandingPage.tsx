import React from 'react';
import {
  AppBar, Box, Button, Card, CardContent, Chip,
  Container, Divider, Stack, Toolbar, Typography,
} from '@mui/material';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import AnalyticsOutlinedIcon from '@mui/icons-material/AnalyticsOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined';

interface LandingPageProps {
  onLogin: () => void;
  onRegister: () => void;
}

interface Plan {
  name: string;
  price: string;
  launchPrice: string;
  description: string;
  vacancies: string;
  recruiters: string;
  features: string[];
  highlighted?: boolean;
}

const features = [
  {
    icon: <WorkOutlineIcon />,
    title: 'Gestão de vagas',
    description: 'Cadastre oportunidades, organize informações e acompanhe o status das vagas.',
  },
  {
    icon: <GroupsOutlinedIcon />,
    title: 'Organização de candidatos',
    description: 'Centralize os dados dos candidatos e mantenha currículos associados às oportunidades.',
  },
  {
    icon: <AnalyticsOutlinedIcon />,
    title: 'Análise de compatibilidade',
    description: 'Compare os requisitos das vagas com as informações dos currículos para apoiar suas decisões.',
  },
];

const plans: Plan[] = [
  {
    name: 'Essencial',
    price: 'R$ 99,90',
    launchPrice: 'R$ 79,90',
    description: 'Para pequenas empresas que estão organizando seus processos seletivos.',
    vacancies: 'Até 3 vagas ativas',
    recruiters: 'Até 2 recrutadores',
    features: [
      'Gestão de vagas',
      'Cadastro de candidatos',
      'Upload de currículos',
      'Análise de compatibilidade',
    ],
  },
  {
    name: 'Profissional',
    price: 'R$ 199,90',
    launchPrice: 'R$ 149,90',
    description: 'Para equipes que precisam conduzir processos seletivos com frequência.',
    vacancies: 'Até 10 vagas ativas',
    recruiters: 'Até 5 recrutadores',
    features: [
      'Todos os recursos do Essencial',
      'Dashboard de acompanhamento',
      'Gestão de equipe',
      'Suporte prioritário',
    ],
    highlighted: true,
  },
  {
    name: 'Empresarial',
    price: 'R$ 399,90',
    launchPrice: 'R$ 299,90',
    description: 'Para empresas com maior volume de vagas e equipes de recrutamento.',
    vacancies: 'Até 30 vagas ativas',
    recruiters: 'Até 15 recrutadores',
    features: [
      'Todos os recursos do Profissional',
      'Maior capacidade operacional',
      'Acompanhamento centralizado',
      'Condições comerciais especiais',
    ],
  },
];

const headingSx = {
  color: '#14243a',
  fontWeight: 800,
  letterSpacing: '-0.03em',
};

export const LandingPage: React.FC<LandingPageProps> = ({
  onLogin,
  onRegister,
}) => (
  <Box sx={{ minHeight: '100vh', bgcolor: '#f7f9fc', color: '#172b4d' }}>
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ bgcolor: '#fff', color: '#14243a', borderBottom: '1px solid #e6ebf2' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 72, justifyContent: 'space-between', gap: 2 }}>
          <Stack direction="row" spacing={1.2} alignItems="center">
            <Box sx={{
              width: 40, height: 40, borderRadius: 2,
              bgcolor: '#1769aa', color: '#fff',
              display: 'grid', placeItems: 'center',
            }}>
              <BusinessCenterOutlinedIcon />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 800, lineHeight: 1.15 }}>
                Talent Working Pro
              </Typography>
              <Typography variant="caption" sx={{ color: '#63748b' }}>
                Recrutamento e análise de talentos
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1}>
            <Button color="inherit" onClick={onLogin}>Entrar</Button>
            <Button variant="contained" onClick={onRegister} sx={{ fontWeight: 700 }}>
              Cadastro de candidato
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>

    <Box sx={{
      background: 'linear-gradient(125deg, #102d4f 0%, #145b91 58%, #1976b9 100%)',
      color: '#fff',
    }}>
      <Container maxWidth="lg">
        <Box sx={{ py: { xs: 8, md: 12 }, maxWidth: 790 }}>
          <Chip
            label="Plataforma de recrutamento"
            sx={{ mb: 3, bgcolor: 'rgba(255,255,255,0.14)', color: '#fff', fontWeight: 700 }}
          />
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4.1rem' },
              lineHeight: 1.08, fontWeight: 800,
              letterSpacing: '-0.045em', mb: 3,
            }}
          >
            Encontre talentos. Organize processos. Faça escolhas melhores.
          </Typography>
          <Typography sx={{
            fontSize: { xs: '1.05rem', md: '1.25rem' },
            color: 'rgba(255,255,255,0.86)',
            lineHeight: 1.7, maxWidth: 680, mb: 4,
          }}>
            O Talent Working Pro reúne vagas, currículos e ferramentas de
            análise de compatibilidade para ajudar sua empresa a conduzir
            o recrutamento com mais organização.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              size="large"
              variant="contained"
              onClick={onLogin}
              endIcon={<ArrowForwardIcon />}
              sx={{
                bgcolor: '#fff', color: '#145b91',
                px: 3, py: 1.5, fontWeight: 800,
                '&:hover': { bgcolor: '#eaf3fb' },
              }}
            >
              Acessar plataforma
            </Button>
            <Button
              size="large"
              variant="outlined"
              href="#funcionalidades"
              sx={{
                color: '#fff', borderColor: 'rgba(255,255,255,0.65)',
                px: 3, py: 1.5, fontWeight: 700,
                '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
              }}
            >
              Conhecer funcionalidades
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>

    <Container maxWidth="lg" id="funcionalidades" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={{ textAlign: 'center', maxWidth: 720, mx: 'auto', mb: 5 }}>
        <Typography variant="overline" sx={{ color: '#1769aa', fontWeight: 800 }}>
          RECURSOS DA PLATAFORMA
        </Typography>
        <Typography
          component="h2"
          sx={{ ...headingSx, fontSize: { xs: '2rem', md: '2.7rem' }, mt: 1, mb: 2 }}
        >
          O recrutamento mais organizado, do início à análise
        </Typography>
        <Typography sx={{ color: '#62738a', lineHeight: 1.7 }}>
          Ferramentas para estruturar oportunidades, reunir informações
          dos candidatos e apoiar a avaliação de compatibilidade.
        </Typography>
      </Box>

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        gap: 3,
      }}>
        {features.map((feature) => (
          <Card key={feature.title} elevation={0} sx={{
            height: '100%', border: '1px solid #e5ebf2',
            borderRadius: 3, boxShadow: '0 8px 28px rgba(20,45,75,0.045)',
          }}>
            <CardContent sx={{ p: 3.5 }}>
              <Box sx={{
                width: 52, height: 52, borderRadius: 2,
                bgcolor: '#e8f2fb', color: '#1769aa',
                display: 'grid', placeItems: 'center', mb: 2.5,
              }}>
                {feature.icon}
              </Box>
              <Typography variant="h6" sx={{ color: '#172b4d', fontWeight: 800, mb: 1.2 }}>
                {feature.title}
              </Typography>
              <Typography sx={{ color: '#62738a', lineHeight: 1.7 }}>
                {feature.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>

    <Box sx={{ bgcolor: '#fff', borderTop: '1px solid #e9eef4', borderBottom: '1px solid #e9eef4' }}>
      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Typography variant="overline" sx={{ color: '#1769aa', fontWeight: 800 }}>
            COMO FUNCIONA
          </Typography>
          <Typography component="h2" sx={{
            ...headingSx, fontSize: { xs: '2rem', md: '2.7rem' }, mt: 1,
          }}>
            Um fluxo simples para sua equipe
          </Typography>
        </Box>
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
        }}>
          {[
            ['01', 'Cadastre as vagas', 'Defina as oportunidades e organize as informações de cada posição.'],
            ['02', 'Reúna os currículos', 'Centralize os dados e documentos dos candidatos relacionados às vagas.'],
            ['03', 'Analise os talentos', 'Utilize a análise de compatibilidade para apoiar a avaliação dos perfis.'],
          ].map(([number, title, description]) => (
            <Box key={number} sx={{ p: 3, borderRadius: 3, bgcolor: '#f7f9fc' }}>
              <Typography sx={{ color: '#1769aa', fontSize: '2rem', fontWeight: 800, mb: 1 }}>
                {number}
              </Typography>
              <Typography variant="h6" sx={{ color: '#172b4d', fontWeight: 800, mb: 1 }}>
                {title}
              </Typography>
              <Typography sx={{ color: '#62738a', lineHeight: 1.7 }}>
                {description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>

    <Container maxWidth="lg" id="planos" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 90 }}>
      <Box sx={{ textAlign: 'center', maxWidth: 760, mx: 'auto', mb: 4 }}>
        <Typography variant="overline" sx={{ color: '#1769aa', fontWeight: 800 }}>
          PLANOS EM PLANEJAMENTO
        </Typography>
        <Typography component="h2" sx={{
          ...headingSx, fontSize: { xs: '2rem', md: '2.7rem' }, mt: 1, mb: 2,
        }}>
          Uma opção para cada momento da sua empresa
        </Typography>
        <Typography sx={{ color: '#62738a', lineHeight: 1.7 }}>
          Conheça nossa proposta inicial. Valores, limites e condições
          ainda serão validados antes do início das contratações.
        </Typography>
      </Box>

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
        gap: 3, alignItems: 'stretch',
      }}>
        {plans.map((plan) => (
          <Card key={plan.name} elevation={0} sx={{
            position: 'relative', height: '100%', borderRadius: 3,
            border: plan.highlighted ? '2px solid #1769aa' : '1px solid #e2e9f1',
            boxShadow: plan.highlighted
              ? '0 14px 36px rgba(23,105,170,0.13)'
              : '0 8px 28px rgba(20,45,75,0.045)',
          }}>
            {plan.highlighted && (
              <Chip
                label="Plano recomendado"
                color="primary"
                sx={{ position: 'absolute', top: 16, right: 16, fontWeight: 700 }}
              />
            )}
            <CardContent sx={{ p: 3.2, display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Typography variant="h5" sx={{ color: '#172b4d', fontWeight: 800, mb: 1 }}>
                {plan.name}
              </Typography>
              <Typography sx={{ color: '#62738a', minHeight: 72, lineHeight: 1.6 }}>
                {plan.description}
              </Typography>
              <Box sx={{ my: 2.5 }}>
                <Typography variant="body2" sx={{ color: '#8997a8', textDecoration: 'line-through' }}>
                  {plan.price}/mês
                </Typography>
                <Typography sx={{ color: '#1769aa', fontSize: '2rem', fontWeight: 800, lineHeight: 1.2 }}>
                  {plan.launchPrice}
                </Typography>
                <Typography variant="body2" sx={{ color: '#62738a' }}>
                  valor mensal sugerido para lançamento
                </Typography>
              </Box>
              <Divider sx={{ mb: 2.5 }} />
              <Stack spacing={1.5} sx={{ mb: 3, flexGrow: 1 }}>
                {[plan.vacancies, plan.recruiters, ...plan.features].map((item) => (
                  <Stack key={item} direction="row" spacing={1} alignItems="flex-start">
                    <CheckCircleOutlineIcon sx={{ color: '#21845b', fontSize: 20, mt: '2px' }} />
                    <Typography variant="body2" sx={{ color: '#40536b', lineHeight: 1.5 }}>
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <Button fullWidth variant={plan.highlighted ? 'contained' : 'outlined'} disabled sx={{ py: 1.2 }}>
                Contratação em breve
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Typography variant="caption" sx={{
        display: 'block', color: '#7b8999', textAlign: 'center', mt: 3, lineHeight: 1.6,
      }}>
        Os planos e preços são uma proposta inicial. Limites de armazenamento,
        processamento de currículos, recursos e condições comerciais serão
        definidos antes da abertura das assinaturas.
      </Typography>
    </Container>

    <Box sx={{ bgcolor: '#102d4f', color: '#fff' }}>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Box sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 3,
        }}>
          <Box sx={{ maxWidth: 650 }}>
            <Typography component="h2" variant="h4" sx={{ color: '#fff', fontWeight: 800, mb: 1.5 }}>
              Conheça o Talent Working Pro
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.7 }}>
              A plataforma está em evolução. Acesse sua conta para conhecer
              os recursos disponíveis ou crie seu cadastro de candidato.
            </Typography>
          </Box>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button
              variant="contained"
              onClick={onLogin}
              endIcon={<ArrowForwardIcon />}
              sx={{ bgcolor: '#fff', color: '#145b91', fontWeight: 800, '&:hover': { bgcolor: '#eaf3fb' } }}
            >
              Entrar na plataforma
            </Button>
            <Button
              variant="outlined"
              onClick={onRegister}
              sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.65)' }}
            >
              Cadastro de candidato
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>

    <Box component="footer" sx={{ bgcolor: '#0b2038', color: 'rgba(255,255,255,0.68)' }}>
      <Container maxWidth="lg" sx={{
        py: 3, display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', gap: 1,
      }}>
        <Typography variant="body2">
          © {new Date().getFullYear()} Talent Working Pro. Todos os direitos reservados.
        </Typography>
        <Typography variant="body2">
          Plataforma de recrutamento e análise de talentos.
        </Typography>
      </Container>
    </Box>
  </Box>
);
