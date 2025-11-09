import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Stack,
  CircularProgress,
  Chip,
  Fade,
  Divider,
  Tooltip
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Layout from '../../components/Layout';

export default function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/notifications', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        Accept: 'application/json',
      },
    })
      .then(res => res.json())
      .then(data => {
        setNotifications(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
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
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          🔔 Mes Notifications
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={1}>
          Vous trouverez ici toutes les notifications liées à vos tickets.
        </Typography>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={6}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Box textAlign="center" mt={6}>
          <Typography variant="body1" color="text.secondary">
            Aucune notification disponible.
          </Typography>
        </Box>
      ) : (
        <Stack spacing={2}>
          {notifications.map((notif) => (
            <Fade in timeout={500} key={notif.id}>
              <Paper
                elevation={3}
                sx={{
                  p: 2.5,
                  display: 'flex',
                  alignItems: 'flex-start',
                  borderLeft: `6px solid ${notif.read_at ? '#cfd8dc' : '#1976d2'}`,
                  bgcolor: notif.read_at ? '#f9f9f9' : '#e3f2fd',
                  transition: 'all 0.3s ease',
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: '#1976d2',
                    mr: 2,
                    mt: 0.5,
                    width: 40,
                    height: 40,
                  }}
                >
                  <NotificationsIcon />
                </Avatar>

                <Box flex={1}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {notif.data.message}
                  </Typography>

                  {/* Correction ici : on remplace Typography par Box avec component="div" */}
                  <Box
                    component="div"
                    sx={{ display: 'inline-flex', alignItems: 'center', color: 'text.secondary' }}
                  >
                    Ticket : <strong>{notif.data.title}</strong>
                    <Tooltip title={`Statut actuel du ticket : ${notif.data.status}`}>
                      <Chip
                        label={notif.data.status}
                        size="small"
                        color={getStatusColor(notif.data.status)}
                        variant="outlined"
                        sx={{ ml: 1 }}
                      />
                    </Tooltip>
                  </Box>

                  <Divider sx={{ my: 1 }} />

                  <Typography variant="caption" color="text.disabled">
                    Reçu le : {new Date(notif.created_at).toLocaleString('fr-FR')}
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
