import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  Box,
  Grid,
  CircularProgress,
  Fade,
  Button,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import {
  Restaurant as RestaurantIcon,
  People as PeopleIcon,
  Event as EventIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import axios from 'axios';

// A simple stat card component
const StatCard = ({ title, value, icon, color }) => (
  <Paper
    elevation={3}
    sx={{
      p: 3,
      borderRadius: 3,
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      bgcolor: `${color}.lightest`,
      borderLeft: `5px solid ${color}.main`,
    }}
  >
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 50,
        height: 50,
        borderRadius: '50%',
        bgcolor: `${color}.main`,
        color: 'white',
      }}
    >
      {icon}
    </Box>
    <Box>
      <Typography variant="h6" fontWeight={700} color="text.primary">
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary" fontWeight={500}>
        {title}
      </Typography>
    </Box>
  </Paper>
);

const OrganiserDashboard = () => {
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({ totalFollowers: 0, totalEvents: 0 });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch stats and events
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    const token = localStorage.getItem('token');
    
    if (!token) {
      setError('Please log in to view this page.');
      setLoading(false);
      return;
    }

    try {
      // Fetch stats and events in parallel
      const [statsRes, eventsRes] = await Promise.all([
        axios.get('http://localhost:8080/api/profile/stats', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get('http://localhost:8080/api/profile/my-events', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      
      console.log('Stats:', statsRes.data);
      console.log('Events:', eventsRes.data);
      
      setStats(statsRes.data);
      setEvents(eventsRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err.response?.data?.message || 'Failed to fetch dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const formatCategoryLabel = (cat) => {
    if (!cat) return 'N/A';
    return cat.charAt(0) + cat.slice(1).toLowerCase();
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f9fafc', py: 5 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Paper
          elevation={3}
          sx={{
            p: 4,
            mb: 4,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #fdfdfd 0%, #f7f9fc 100%)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 64,
                height: 64,
                borderRadius: '50%',
                bgcolor: '#e3f2fd',
                mr: 1,
                boxShadow: '0 3px 10px rgba(25,118,210,0.2)',
              }}
            >
              <RestaurantIcon sx={{ fontSize: 36, color: '#1976d2' }} />
            </Box>
            <Box>
              <Typography
                variant="h4"
                fontWeight={800}
                color="text.primary"
              >
                Organiser Dashboard
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Manage your events and track audience engagement.
              </Typography>
            </Box>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <StatCard
                title="Total audience"
                value={stats.totalFollowers || 0}
                icon={<PeopleIcon />}
                color={{ main: '#1976d2', lightest: '#e3f2fd' }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <StatCard
                title="Total Events"
                value={stats.totalEvents || 0}
                icon={<EventIcon />}
                color={{ main: '#388e3c', lightest: '#e8f5e9' }}
              />
            </Grid>
          </Grid>
        </Paper>

        {error && (
          <Fade in={Boolean(error)}>
            <Alert
              severity="error"
              sx={{ mb: 3, borderRadius: 2 }}
              onClose={() => setError('')}
            >
              {error}
            </Alert>
          </Fade>
        )}

        {/* My Events Table */}
        <Paper
          elevation={4}
          sx={{
            borderRadius: 3,
            overflow: 'hidden',
          }}
        >
          <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0', bgcolor: '#fafafa' }}>
            <Typography variant="h6" fontWeight={700}>
              My Events ({events.length})
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Track ratings and comments for your events
            </Typography>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f7f7f7' }}>
                  <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>
                    Event Title
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>
                    Category
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>
                    Avg. Rating
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: 700, color: 'text.secondary' }}
                  >
                    Total Ratings
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: 700, color: 'text.secondary' }}
                  >
                    Total Comments
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : events.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                      <Typography variant="body1" color="text.secondary" fontWeight={500}>
                        You haven't created any events yet.
                      </Typography>
                      <Button
                        component={RouterLink}
                        to="/create-event"
                        variant="contained"
                        sx={{ mt: 2, textTransform: 'none', fontWeight: 600 }}
                      >
                        Create Your First Event
                      </Button>
                    </TableCell>
                  </TableRow>
                ) : (
                  events.map((event) => (
                    <TableRow
                      key={event.id}
                      sx={{
                        '&:last-child td': { border: 0 },
                        transition: 'background-color 0.25s ease',
                        '&:hover': { bgcolor: '#f9f9f9' },
                      }}
                    >
                      <TableCell>
                        <RouterLink
                          to={`/event/${event.id}`}
                          style={{
                            textDecoration: 'none',
                            color: '#1976d2',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                          }}
                        >
                          {event.title}
                        </RouterLink>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {formatCategoryLabel(event.category)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <StarIcon sx={{ color: '#ffc107', fontSize: 16 }} />
                          <Typography variant="body2" fontWeight={600}>
                            {(event.averageRating || 0).toFixed(1)}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" fontWeight={600}>
                          {event.ratingCount || 0}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" fontWeight={600}>
                          {event.commentCount || 0}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>
    </Box>
  );
};

export default OrganiserDashboard;