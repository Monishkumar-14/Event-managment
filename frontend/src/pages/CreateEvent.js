import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Avatar,
  Fade,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { Event as EventIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import axios from 'axios';

const CreateEvent = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    ingredients: '',
    instructions: '',
    category: 'CULTURAL',
    imageUrl: '',
    videoUrl: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  useEffect(() => {
    if (isEditMode) {
      setLoading(true);
      const fetchEvent = async () => {
        try {
          const token = localStorage.getItem('token');
          const response = await axios.get(`http://localhost:8080/api/events/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setFormData({
            title: response.data.title,
            description: response.data.description,
            ingredients: response.data.ingredients,
            instructions: response.data.instructions,
            category: response.data.category,
            imageUrl: response.data.imageUrl || '',
            videoUrl: response.data.videoUrl || '',
          });
        } catch {
          setError('Failed to load event data for editing.');
        } finally {
          setLoading(false);
        }
      };
      fetchEvent();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };
      let response;

      if (isEditMode) {
        response = await axios.put(`http://localhost:8080/api/events/${id}`, formData, { headers });
        setSuccess('Event updated successfully!');
      } else {
        response = await axios.post(`http://localhost:8080/api/events`, formData, { headers });
        setSuccess('Event created successfully!');
      }

      setTimeout(() => navigate(`/event/${response.data.id}`), 1800);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit event. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        bgcolor: '#f4f6f8',
        minHeight: '100vh',
        py: 5,
        display: 'flex',
        alignItems: 'flex-start',
      }}
    >
      <Container component="main" maxWidth="md">
        <Button
          onClick={() => navigate(isEditMode ? `/event/${id}` : '/')}
          startIcon={<ArrowBackIcon />}
          sx={{
            mb: 3,
            textTransform: 'none',
            fontWeight: 600,
            color: '#1976d2',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          {isEditMode ? 'Back to Event' : 'Back to Home'}
        </Button>

        <Paper
          elevation={5}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            position: 'relative',
            background: 'linear-gradient(180deg, #ffffff 0%, #f9f9f9 100%)',
            boxShadow: '0 6px 24px rgba(0,0,0,0.08)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
              <EventIcon />
            </Avatar>
            <Typography component="h1" variant="h4" fontWeight={800}>
              {isEditMode ? 'Edit Event' : 'Create a New Event'}
            </Typography>
          </Box>

          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="title"
                label="Event Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
              />

              <FormControl fullWidth margin="normal">
                <InputLabel id="category-label">Category</InputLabel>
                <Select
                  labelId="category-label"
                  id="category"
                  name="category"
                  value={formData.category}
                  label="Category"
                  onChange={handleChange}
                >
                  <MenuItem value="CULTURAL">Cultural</MenuItem>
                  <MenuItem value="TECHNICAL">Technical</MenuItem>
                  <MenuItem value="EDUCATIONAL">Educational</MenuItem>
                  <MenuItem value="SPORTS">Sports</MenuItem>
                </Select>
              </FormControl>

              <TextField
                margin="normal"
                fullWidth
                id="imageUrl"
                label="Image URL (optional)"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
              />

              <TextField
                margin="normal"
                fullWidth
                id="videoUrl"
                label="Video URL (optional)"
                name="videoUrl"
                value={formData.videoUrl}
                onChange={handleChange}
              />

              <TextField
                margin="normal"
                required
                fullWidth
                id="description"
                label="Description"
                name="description"
                multiline
                rows={3}
                value={formData.description}
                onChange={handleChange}
              />

              <TextField
                margin="normal"
                required
                fullWidth
                id="ingredients"
                label="Event Details / Requirements (one per line)"
                name="ingredients"
                multiline
                rows={4}
                helperText="List each item on a new line."
                value={formData.ingredients}
                onChange={handleChange}
              />

              <TextField
                margin="normal"
                required
                fullWidth
                id="instructions"
                label="Schedule / Instructions"
                name="instructions"
                multiline
                rows={6}
                value={formData.instructions}
                onChange={handleChange}
              />

              {/* Feedback Messages */}
              {error && (
                <Fade in={Boolean(error)}>
                  <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                    {error}
                  </Alert>
                </Fade>
              )}
              {success && (
                <Fade in={Boolean(success)}>
                  <Alert severity="success" sx={{ mt: 2, borderRadius: 2 }}>
                    {success}
                  </Alert>
                </Fade>
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  mt: 3,
                  mb: 2,
                  py: 1.5,
                  fontWeight: 700,
                  borderRadius: 2,
                  background: 'linear-gradient(90deg, #1e88e5, #1565c0)',
                  boxShadow: '0 6px 12px rgba(21,101,192,0.25)',
                  '&:hover': {
                    boxShadow: '0 8px 16px rgba(21,101,192,0.35)',
                    transform: 'translateY(-1px)',
                    transition: 'all 0.25s ease',
                  },
                }}
              >
                {isEditMode ? 'Update Event' : 'Create Event'}
              </Button>
            </Box>
          )}
        </Paper>

        {/* Footer */}
        <Typography
          variant="caption"
          align="center"
          display="block"
          sx={{ mt: 4, color: 'text.secondary' }}
        >
          © {new Date().getFullYear()} EventEase Platform
        </Typography>
      </Container>
    </Box>
  );
};

export default CreateEvent;
