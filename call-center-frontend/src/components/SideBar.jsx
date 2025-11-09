import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Drawer,
  Toolbar,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Button,
  Typography,
  Box,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { getUser, logoutUser } from '../redux/actions/authAction';

// Icônes Material UI
import DashboardIcon from '@mui/icons-material/Dashboard';
import CallIcon from '@mui/icons-material/Call';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import NotificationsIcon from '@mui/icons-material/Notifications';
import GroupIcon from '@mui/icons-material/Group';

const drawerWidth = 240;

export default function Sidebar({ open, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const user = useSelector((state) => state.auth.user);
  const role = user?.role;

  useEffect(() => {
    if (!user) {
      dispatch(getUser());
    }
  }, [dispatch, user]);

  const getMenuItems = () => {
    if (role === 'agent') {
      return [
        { text: 'Les Statistiques', path: '/', icon: <DashboardIcon /> },
        { text: 'Mes Appels', path: '/mycall', icon: <CallIcon /> },
        { text: 'Mes Tickets', path: '/my-tickets', icon: <ConfirmationNumberIcon /> },
        { text: 'Mes Notifications', path: '/notifications', icon: <NotificationsIcon /> },
      ];
    } else if (role === 'superviseur') {
      return [
        { text: 'Les Statistiques', path: '/supperviseur/dashboard', icon: <DashboardIcon /> },
        { text: 'Les Appels', path: '/supperviseur/calls', icon: <CallIcon /> },
        { text: 'Les Tickets', path: '/supperviseur/tickets', icon: <ConfirmationNumberIcon /> },
        { text: 'Les Agents', path: '/supperviseur/Agents', icon: <GroupIcon /> },
        { text: 'Les Notifications', path: '/supperviseur/notifications', icon: <NotificationsIcon /> },
      ];
    }
    return [];
  };

  const menuItems = getMenuItems();

  const handleLogout = () => {
    if (window.confirm('Voulez-vous vraiment vous déconnecter ?')) {
      dispatch(logoutUser());
      navigate('/login');
    }
  };

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'persistent'}
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#1e1e2f',
          color: '#fff',
        },
      }}
      ModalProps={{
        keepMounted: true,
      }}
    >
      <Toolbar />
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ color: '#90caf9', mb: 2 }}>
          Menu
        </Typography>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />
        <List>
          {menuItems.map(({ text, path, icon }) => {
            const isSelected = location.pathname === path;
            return (
              <ListItemButton
                key={text}
                component={Link}
                to={path}
                selected={isSelected}
                sx={{
                  px: 3,
                  borderRadius: 1,
                  my: 0.5,
                  backgroundColor: isSelected ? '#283593' : 'transparent',
                  '&:hover': { backgroundColor: '#3949ab' },
                  color: isSelected ? '#fff' : '#cfd8dc',
                }}
                onClick={isMobile ? onClose : undefined}
              >
                <ListItemIcon sx={{ color: isSelected ? '#fff' : '#90caf9', minWidth: 36 }}>
                  {icon}
                </ListItemIcon>
                <ListItemText
                  primary={text}
                  primaryTypographyProps={{
                    fontWeight: isSelected ? 'bold' : 'normal',
                    fontSize: 14,
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      <Box sx={{ mt: 'auto', p: 2 }}>
        <Button
          fullWidth
          variant="contained"
          onClick={handleLogout}
          sx={{
            background: 'linear-gradient(to right, #9487ceff, #7897c5ff, #7c64e4ff, #6c59d6ff)',
            color: '#fff',
            '&:hover': {
              background: 'linear-gradient(to right, #d8363a, #c62828)',
            },
          }}
        >
          Déconnexion
        </Button>
      </Box>
    </Drawer>
  );
}
