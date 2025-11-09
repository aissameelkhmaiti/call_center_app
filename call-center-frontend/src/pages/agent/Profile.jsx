import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Alert,
  Paper,
  Grid,
  CircularProgress,
  Divider,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import Layout from '../../components/Layout';
import { getUser } from '../../redux/actions/authAction';

export default function Profile() {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    password: '',
  });

  const [formError, setFormError] = useState(null);
  const [formSuccess, setFormSuccess] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        role: user.role || '',
        password: '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!formData.name.trim() || !formData.email.trim()) {
      setFormError("Le nom et l'email sont obligatoires.");
      return;
    }

    if (formData.password && formData.password.length < 6) {
      setFormError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setFormSuccess('Profil mis à jour avec succès !');
      // Dispatch update profile action here
    }, 1500);
  };

  return (
    <Layout>
      <Box maxWidth="md" mx="auto" px={2} py={5}>
        <Typography variant="h4" fontWeight="bold" color="primary" align="center" gutterBottom>
          Gestion du Profile
        </Typography>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={6}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ mt: 3 }}>
            Erreur : {error}
          </Alert>
        ) : (
          <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Informations Utilisateur
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="body1" gutterBottom>
              <strong>Nom :</strong> {user?.name || '-'}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Email :</strong> {user?.email || '-'}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <strong>Rôle :</strong> {user?.role || '-'}
            </Typography>

            <Box mt={4}>
              <Typography variant="h6" gutterBottom>
                Modifier le Profil
              </Typography>
              <Divider sx={{ mb: 2 }} />

              {formError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {formError}
                </Alert>
              )}
              {formSuccess && (
                <Alert severity="success" sx={{ mb: 2 }}>
                  {formSuccess}
                </Alert>
              )}

              <Box component="form" noValidate onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Nom"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      fullWidth
                      required
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      fullWidth
                      required
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      label="Rôle"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      fullWidth
                      disabled
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      label="Nouveau mot de passe"
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Laissez vide pour ne pas changer"
                      fullWidth
                    />
                  </Grid>
                </Grid>

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={isSubmitting}
                  sx={{
                    mt: 4,
                    py: 1.5,
                    fontWeight: 'bold',
                    background: 'linear-gradient(to right, #b82906ff, #d8363a, #321b99ff, #1d079cff)',
                    '&:hover': {
                      opacity: 0.9,
                    },
                  }}
                >
                  {isSubmitting ? 'Mise à jour...' : 'Mettre à jour'}
                </Button>
              </Box>
            </Box>
          </Paper>
        )}
      </Box>
    </Layout>
  );
}
