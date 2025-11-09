// components/Navbar.jsx
import React, { useEffect, useState } from 'react';
import {
  AppBar, Toolbar, IconButton, Typography, Avatar, Menu, MenuItem, Box, Badge, useMediaQuery, useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useDispatch, useSelector } from 'react-redux';
import { getUnreadNotifications, markNotificationsRead } from '../redux/actions/notificationActions';
import { getUser, logoutUser } from '../redux/actions/authAction';
import { useNavigate } from 'react-router-dom';

const drawerWidth = 240;

const Navbar = ({ open, toggleDrawer }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const user = useSelector((state) => state.auth.user);
  const unreadNotifications = useSelector((state) => state.notifications.unread);

  const [anchorEl, setAnchorEl] = useState(null);

  // 🌙 Gestion du Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    if (localStorage.getItem("theme") === "dark") return true;
    if (localStorage.getItem("theme") === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (!user) {
      dispatch(getUser());
    }
    dispatch(getUnreadNotifications());

    const interval = setInterval(() => {
      dispatch(getUnreadNotifications());
    }, 30000);

    return () => clearInterval(interval);
  }, [dispatch, user]);

  // 🔥 Synchroniser le dark mode avec Tailwind
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleAvatarClick = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleProfile = () => {
    handleClose();
    if (user?.role === 'agent') navigate('/profile-agent');
    else if (user?.role === 'superviseur') navigate('/profile-superviseur');
  };

  const handleLogout = () => {
    if (window.confirm('Voulez-vous vraiment vous déconnecter ?')) {
      dispatch(logoutUser());
      navigate('/login');
    }
  };

  const handleNotificationsClick = () => {
    if (user?.role === 'agent') {
      navigate('/notifications');
    } else if (user?.role === 'superviseur') {
      navigate('/supperviseur/notifications');
    }
    dispatch(markNotificationsRead());
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        background: 'linear-gradient(to right, #b82906ff, #d8363a, #321b99ff, #1d079cff)',
        width: open ? `calc(100% - ${drawerWidth}px)` : '100%',
        ml: open ? `${drawerWidth}px` : 0,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: 2, minHeight: 64 }}>
        <IconButton color="inherit" onClick={toggleDrawer}>
          {open ? <ChevronLeftIcon /> : <MenuIcon />}
        </IconButton>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {!isMobile && (
            <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
              {user ? user.name : 'Chargement...'}
            </Typography>
          )}

          {/* 🌙 Bouton Dark Mode */}
          <IconButton color="inherit" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>

          <IconButton color="inherit" onClick={handleNotificationsClick}>
            <Badge badgeContent={Math.min(unreadNotifications || 0, 99)} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          <Avatar
            alt={user?.name}
            src={user?.avatar || '/avatar.jpg'}
            sx={{ width: isMobile ? 32 : 40, height: isMobile ? 32 : 40, cursor: 'pointer' }}
            onClick={handleAvatarClick}
          />

          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose} disableRestoreFocus={false} >
            <MenuItem onClick={handleProfile}>Profile</MenuItem>
            <MenuItem onClick={handleLogout}>Déconnexion</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
