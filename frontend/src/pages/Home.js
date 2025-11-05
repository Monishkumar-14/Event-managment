import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Grid,
  TextField,
  InputAdornment,
  Chip,
  Box,
  Typography,
  Tabs,
  Tab,
  Alert,
  Paper,
  alpha,
  Fade,
  Grow
} from '@mui/material';
import { Search, Explore, RssFeed, FilterList, EventBusy } from '@mui/icons-material';
import EventCard from '../components/EventCard';
import axios from 'axios';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [tab, setTab] = useState(0);
  const [error, setError] = useState('');

  const isLoggedIn = !!localStorage.getItem('token');

  const fetchEvents = useCallback(async () => {
    try {
      setError('');
      let url = 'http://localhost:8080/api/events';
      const token = localStorage.getItem('token');

      if (tab === 1 && isLoggedIn) url = 'http://localhost:8080/api/events/feed';
      if (tab === 0) {
        if (searchTerm) {
          url = `http://localhost:8080/api/events/search?keyword=${searchTerm}`;
        } else if (selectedCategory) {
          url = `http://localhost:8080/api/events/category/${selectedCategory}`;
        }
      }

      const response = await axios.get(url, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setEvents(response.data);
    } catch (err) {
      console.error('Error fetching events:', err);
      setError('Could not fetch events.');
    }
  }, [searchTerm, selectedCategory, tab, isLoggedIn]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
    setSearchTerm('');
    setSelectedCategory('');
  };

  const categories = ['CULTURAL', 'TECHNICAL', 'EDUCATIONAL', 'SPORTS'];
  const formatCategoryLabel = (cat) => cat.charAt(0) + cat.slice(1).toLowerCase();

  return (
    <Box sx={{ bgcolor: '#f4f6f8', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box sx={{ mb: 4, textAlign: { xs: 'center', md: 'left' } }}>
          <Typography
            variant="h3"
            fontWeight={800}
            sx={{
              background: 'linear-gradient(90deg, #1e88e5, #1565c0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
            }}
          >
            Discover Amazing Events
          </Typography>
          <Typography variant="body1" color="text.secondary" fontSize="1.1rem">
            Explore curated experiences from talented organisers
          </Typography>
        </Box>

        {/* Search & Filter Panel */}
        <Paper
          elevation={3}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 3,
            bgcolor: 'white',
            boxShadow: '0 4px 24px rgba(0,0,0,0.05)',
          }}
        >
          {isLoggedIn && (
            <Tabs
              value={tab}
              onChange={handleTabChange}
              sx={{
                mb: 3,
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                  minHeight: 48,
                },
                '& .MuiTabs-indicator': { backgroundColor: '#1976d2' },
                '& .Mui-selected': { color: '#1976d2 !important' },
              }}
            >
              <Tab
                icon={<Explore sx={{ mr: 1 }} />}
                iconPosition="start"
                label="Discover"
              />
              <Tab
                icon={<RssFeed sx={{ mr: 1 }} />}
                iconPosition="start"
                label="Registered Events"
              />
            </Tabs>
          )}

          {tab === 0 && (
            <Fade in={true}>
              <Box>
                {/* Search Field */}
                <TextField
                  fullWidth
                  placeholder="Search for events, categories, or organisers..."
                  variant="outlined"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    mb: 3,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 6,
                      bgcolor: alpha('#000', 0.02),
                      '&:hover': { bgcolor: alpha('#000', 0.04) },
                      '&.Mui-focused': { bgcolor: 'white', borderColor: '#1976d2' },
                    },
                  }}
                />

                {/* Category Chips */}
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1.5,
                    alignItems: 'center',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <FilterList color="action" fontSize="small" />
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color="text.secondary"
                    >
                      Filter by:
                    </Typography>
                  </Box>
                  <Chip
                    label="All Events"
                    onClick={() => setSelectedCategory('')}
                    color={selectedCategory === '' ? 'primary' : 'default'}
                    variant={selectedCategory === '' ? 'filled' : 'outlined'}
                    sx={chipStyle(selectedCategory === '')}
                  />
                  {categories.map((cat) => (
                    <Chip
                      key={cat}
                      label={formatCategoryLabel(cat)}
                      onClick={() => setSelectedCategory(cat)}
                      color={selectedCategory === cat ? 'primary' : 'default'}
                      variant={selectedCategory === cat ? 'filled' : 'outlined'}
                      sx={chipStyle(selectedCategory === cat)}
                    />
                  ))}
                </Box>
              </Box>
            </Fade>
          )}
        </Paper>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* Event Grid */}
        <Grid 
          container 
          spacing={3} 
          alignItems="stretch" 
          justifyContent="center"
        >
          {events.map((event) => (
            <Grid 
              item 
              key={event.id} 
              xs={12} 
              sm={6}   // 2 per row on medium & above
              md={6}   // 2 per row on desktop
              lg={6}   // still 2 per row on large
              display="flex"
            >
              <EventCard event={event} />
            </Grid>
          ))}
        </Grid>

        {/* Empty State */}
        {events.length === 0 && !error && (
          <Fade in={true}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 4, sm: 8 },
                textAlign: 'center',
                borderRadius: 3,
                border: '2px dashed',
                borderColor: 'divider',
                bgcolor: 'white',
                mt: 4,
              }}
            >
              <Box sx={{ mb: 2 }}>
                {tab === 1 ? (
                  <RssFeed sx={{ fontSize: 72, color: 'text.disabled' }} />
                ) : (
                  <EventBusy sx={{ fontSize: 72, color: 'text.disabled' }} />
                )}
              </Box>
              <Typography variant="h5" fontWeight={700} color="text.secondary" gutterBottom>
                {tab === 1 ? 'No Events in Your Feed' : 'No Events Found'}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {tab === 1
                  ? "You're not following any organisers yet, or they haven't posted events."
                  : 'Try adjusting your search or category filters.'}
              </Typography>
            </Paper>
          </Fade>
        )}
      </Container>
    </Box>
  );
};

// Custom Chip Style
const chipStyle = (isSelected) => ({
  fontWeight: 600,
  borderRadius: 5,
  px: 0.5,
  boxShadow: isSelected ? '0 4px 10px rgba(25,118,210,0.25)' : '0 2px 6px rgba(0,0,0,0.05)',
  transition: 'all 0.3s ease',
  '&.MuiChip-filledPrimary': {
    background: 'linear-gradient(90deg, #1e88e5, #1565c0)',
    color: 'white',
  },
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: '0 6px 12px rgba(0,0,0,0.2)',
  },
});

export default Home;
