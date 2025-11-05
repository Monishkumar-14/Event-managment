import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  Avatar,
  Alert,
  Button,
  CircularProgress,
  Fade,
  Divider
} from '@mui/material';
import {
  Person as PersonIcon,
  ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import EventCard from '../components/EventCard';
import axios from 'axios';

const AdminUserEvents = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch user and events
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('token');
    try {
      const [userRes, eventsRes] = await Promise.all([
        axios.get(`http://localhost:8080/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get(`http://localhost:8080/api/users/${userId}/event`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setUser(userRes.data);
      setEvents(eventsRes.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch user details or events. Please check permissions.');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Loading spinner
  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '80vh',
          bgcolor: '#f4f6f8',
        }}
      >
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#f4f6f8', minHeight: '100vh', py: 5 }}>
      <Container maxWidth="lg">
        {/* Back Button */}
        <Button
          onClick={() => navigate('/admin')}
          startIcon={<ArrowBackIcon />}
          variant="outlined"
          sx={{
            mb: 3,
            borderRadius: 3,
            textTransform: 'none',
            fontWeight: 600,
            px: 2.5,
            py: 1,
            color: '#1976d2',
            borderColor: '#1976d2',
            '&:hover': {
              bgcolor: 'rgba(25, 118, 210, 0.08)',
              borderColor: '#1565c0',
            },
          }}
        >
          Back to Admin Dashboard
        </Button>

        {/* User Header */}
        {user && (
          <Paper
            elevation={4}
            sx={{
              p: 4,
              mb: 5,
              borderRadius: 3,
              overflow: 'hidden',
              position: 'relative',
              background: 'linear-gradient(135deg, #e3f2fd 0%, #f9f9f9 100%)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                position: 'relative',
                zIndex: 2,
              }}
            >
              <Avatar
                sx={{
                  width: 70,
                  height: 70,
                  bgcolor: '#1976d2',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  boxShadow: '0 4px 10px rgba(25,118,210,0.3)',
                }}
              >
                {user.username.substring(0, 2).toUpperCase()}
              </Avatar>
              <Box>
                <Typography
                  variant="h5"
                  fontWeight={800}
                  color="text.primary"
                  sx={{ letterSpacing: 0.3 }}
                >
                  {user.username}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {user.email}
                </Typography>
              </Box>
            </Box>
          </Paper>
        )}

        {error && (
          <Fade in={Boolean(error)}>
            <Alert
              severity="error"
              sx={{
                mb: 3,
                borderRadius: 2,
                fontWeight: 500,
                boxShadow: '0 4px 10px rgba(211,47,47,0.15)',
              }}
              onClose={() => setError('')}
            >
              {error}
            </Alert>
          </Fade>
        )}

        {/* Events Header */}
        <Typography
          variant="h5"
          fontWeight={700}
          sx={{
            mb: 3,
            color: 'text.primary',
            letterSpacing: 0.4,
          }}
        >
          {user ? `${user.username}'s Events` : 'User Events'} ({events.length})
        </Typography>

        {/* Events Grid */}
        <Grid container spacing={3}>
          {events.length > 0 ? (
            events.map((event) => (
              <Grid item key={event.id} xs={12} sm={6} md={4}>
                <Fade in timeout={400}>
                  <Box>
                    <EventCard event={event} />
                  </Box>
                </Fade>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{
                  p: 6,
                  textAlign: 'center',
                  borderRadius: 3,
                  border: '2px dashed',
                  borderColor: 'divider',
                  backgroundColor: '#fafafa',
                  transition: 'all 0.3s ease',
                  '&:hover': { backgroundColor: '#f5f5f5' },
                }}
              >
                <PersonIcon sx={{ fontSize: 72, color: 'text.disabled', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" fontWeight={600}>
                  This user has not created any events.
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1, opacity: 0.8 }}
                >
                  Once they create an event, it will appear here automatically.
                </Typography>
              </Paper>
            </Grid>
          )}
        </Grid>

        {/* Footer */}
        <Divider sx={{ mt: 6, mb: 2, opacity: 0.3 }} />
        <Typography
          variant="caption"
          color="text.secondary"
          align="center"
          display="block"
        >
          © {new Date().getFullYear()} EventEase Admin Panel
        </Typography>
      </Container>
    </Box>
  );
};

export default AdminUserEvents;
