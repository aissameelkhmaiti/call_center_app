import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Paper, Avatar, Stack,
  CircularProgress, Chip, Fade
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Layout from '../../components/Layout';

export default function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log(notifications)

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/notifications/all', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        Accept: 'application/json',
      },
    })
      .then(res => res.json())
      .then(data => {
        setNotifications(data);
        setLoading(false);
        console.log(notifications)
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'ouvert':
        return 'info';
      case 'en cours':
        return 'warning';
      case 'résolu':
        return 'success';
      case 'fermé':
        return 'default';
      default:
        return 'primary';
    }
  };

  return (
    <Layout>
      <Box sx={{ mt: 3, mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          🔔 Les Notifications
        </Typography>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Typography variant="body1" color="text.secondary">
          Aucune notification pour le moment.
        </Typography>
      ) : (
        <Stack spacing={2}>
          {notifications.map((notif) => (
            <Fade in timeout={500} key={notif.id}>
              <Paper
                elevation={3}
                sx={{
                  p: 2,
                  display: 'flex',
                  alignItems: 'flex-start',
                  borderLeft: `6px solid ${notif.read_at ? '#cfd8dc' : '#1976d2'}`,
                  bgcolor: notif.read_at ? '#f5f5f5' : '#e3f2fd',
                  transition: 'background-color 0.3s ease',
                }}
              >
                <Avatar sx={{ bgcolor: '#1976d2', mr: 2, mt: 0.5 }}>
                  <NotificationsIcon />
                </Avatar>

                <Box flex={1}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {notif.data.message}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Ticket : <strong>{notif.data.title}</strong> — Statut :
                    <Chip
                      label={notif.data.status}
                      size="small"
                      color={getStatusColor(notif.data.status)}
                      variant="outlined"
                      sx={{ ml: 1 }}
                    />
                  </Typography>

                  <Typography variant="caption" color="text.disabled">
                    {new Date(notif.created_at).toLocaleString()}
                  </Typography>
                </Box>
              </Paper>
            </Fade>
          ))}
        </Stack>
      )}
    </Layout>
  );
}
