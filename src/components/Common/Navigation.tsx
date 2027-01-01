import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Work as WorkIcon,
  Analytics as AnalyticsIcon,
  Dashboard as DashboardIcon,
  AssignmentOutlined as ApplicationsIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
} from '@mui/icons-material';

interface NavigationProps {
  currentView: 'jobs' | 'analysis' | 'dashboard' | 'applications';
  onViewChange: (view: 'jobs' | 'analysis' | 'dashboard' | 'applications') => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
  onLogout: () => void;
  isPlatformAdmin?: boolean;
  onOpenPlatformAdmin?: () => void;
  canManageApplications?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentView,
  onViewChange,
  darkMode,
  onDarkModeToggle,
  onLogout,
  isPlatformAdmin = false,
  onOpenPlatformAdmin,
  canManageApplications = false,
}) => {
  const [profileMenuAnchor, setProfileMenuAnchor] = useState<null | HTMLElement>(null);

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileMenuAnchor(null);
  };

  const navigationItems = [
    {
      key: 'jobs' as const,
      label: 'Gestão de Vagas',
      icon: <WorkIcon />,
    },
    {
      key: 'analysis' as const,
      label: 'Análise de Talentos',
      icon: <AnalyticsIcon />,
    },
    {
      key: 'dashboard' as const,
      label: 'Dashboard',
      icon: <DashboardIcon />,
    },
    {
      key: 'applications' as const,
      label: 'Gestão de Candidaturas',
      icon: <ApplicationsIcon />,
    },
  ];

  const visibleNavigationItems = navigationItems.filter(
    (item) => item.key !== 'applications' || canManageApplications
  );

  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: 'primary.main' }}>
      <Toolbar>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
          <AnalyticsIcon sx={{ mr: 1, fontSize: 32 }} />
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            TalentAnalyzer PRO
          </Typography>
        </Box>

        {/* Navegação */}
        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
          {visibleNavigationItems.map((item) => (
            <Button
              key={item.key}
              color="inherit"
              startIcon={item.icon}
              onClick={() => onViewChange(item.key)}
              variant={currentView === item.key ? 'outlined' : 'text'}
              sx={{
                borderColor: currentView === item.key ? 'rgba(255,255,255,0.5)' : 'transparent',
                bgcolor: currentView === item.key ? 'rgba(255,255,255,0.1)' : 'transparent',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        {isPlatformAdmin && (
          <Button
            color="inherit"
            onClick={onOpenPlatformAdmin}
            sx={{
              mr: 2,
              border: '1px solid rgba(255,255,255,0.5)',
            }}
          >
            Administração da Plataforma
          </Button>
        )}

        {/* Toggle tema */}
        <IconButton
          color="inherit"
          onClick={onDarkModeToggle}
          sx={{ mr: 1 }}
        >
          {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>

        {/* Menu do usuário */}
        <IconButton
          size="large"
          edge="end"
          aria-label="account of current user"
          aria-controls="menu-appbar"
          aria-haspopup="true"
          onClick={handleProfileMenuOpen}
          color="inherit"
        >
          <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
            <PersonIcon />
          </Avatar>
        </IconButton>

        <Menu
          id="menu-appbar"
          anchorEl={profileMenuAnchor}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          keepMounted
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          open={Boolean(profileMenuAnchor)}
          onClose={handleProfileMenuClose}
        >
          <MenuItem onClick={handleProfileMenuClose}>
            <PersonIcon sx={{ mr: 1 }} />
            Meu Perfil
          </MenuItem>
          <MenuItem onClick={handleProfileMenuClose}>
            <SettingsIcon sx={{ mr: 1 }} />
            Configurações
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => {
              handleProfileMenuClose();
              onLogout();
            }}
          >
            <LogoutIcon sx={{ mr: 1 }} />
            Sair
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};
