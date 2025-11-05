import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Rating,
  Avatar,
  Chip,
  CardContent,
  alpha,
  Stack,
  Fade,
} from '@mui/material';
import {
  Restaurant,
  Comment,
  Star,
  RateReview,
  MenuBook,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import axios from 'axios';

const Profile = () => {
  const [userEvents, setUserEvents] = useState([]);
  const [myComments, setMyComments] = useState([]);
  const [myRatings, setMyRatings] = useState([]);
  const [user, setUser] = useState(null);

  const fetchUserEvents = useCallback(async (token) => {
    try {
      const response = await axios.get('http://localhost:8080/api/profile/my-events', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserEvents(response.data);
    } catch (error) {
      console.error('Error fetching user events:', error);
    }
  }, []);

  const fetchMyComments = useCallback(async (token) => {
    try {
      const response = await axios.get('http://localhost:8080/api/profile/my-comments', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMyComments(response.data);
    } catch (error) {
      console.error('Error fetching user comments:', error);
    }
  }, []);

  const fetchMyRatings = useCallback(async (token) => {
    try {
      const response = await axios.get('http://localhost:8080/api/profile/my-ratings', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMyRatings(response.data);
    } catch (error) {
      console.error('Error fetching user ratings:', error);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');

    if (username) setUser({ username });

    if (token) {
      fetchUserEvents(token);
      fetchMyComments(token);
      fetchMyRatings(token);
    }
  }, [fetchUserEvents, fetchMyComments, fetchMyRatings]);

  const getUserInitials = () =>
    user?.username
      ? user.username
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2)
      : 'U';

  const calculateAverageRating = () => {
    if (myRatings.length === 0) return 0;
    const sum = myRatings.reduce((acc, rating) => acc + rating.score, 0);
    return (sum / myRatings.length).toFixed(1);
  };

  return (
    <Fade in timeout={500}>
      <Box sx={{ bgcolor: '#f4f6f8', minHeight: '100vh', py: 5 }}>
        <Container maxWidth="lg">
          {/* Header */}
          <Paper
            elevation={4}
            sx={{
              p: { xs: 3, md: 5 },
              mb: 5,
              borderRadius: 4,
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
              boxShadow: '0 10px 24px rgba(21,101,192,0.3)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar
                sx={{
                  width: 90,
                  height: 90,
                  bgcolor: 'white',
                  color: '#1565c0',
                  fontSize: '2.2rem',
                  fontWeight: 700,
                  boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
                }}
              >
                {getUserInitials()}
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight={800}>
                  {user?.username || 'User'}
                </Typography>
                <Stack direction="row" spacing={2} sx={{ mt: 2, flexWrap: 'wrap' }}>
                  <Chip
                    icon={<MenuBook />}
                    label={`${userEvents.length} Events`}
                    sx={chipGlass}
                  />
                  <Chip
                    icon={<Comment />}
                    label={`${myComments.length} Comments`}
                    sx={chipGlass}
                  />
                  <Chip
                    icon={<Star />}
                    label={`${myRatings.length} Ratings`}
                    sx={chipGlass}
                  />
                </Stack>
              </Box>
            </Box>
          </Paper>

          <Grid container spacing={4}>
            {/* Left: My Events */}
            <Grid item xs={12} md={8}>
              <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Restaurant color="primary" sx={{ fontSize: 28 }} />
                <Typography variant="h5" fontWeight={800}>
                  My Events
                </Typography>
                <Chip label={userEvents.length} size="small" sx={chipCount} />
              </Box>

              {userEvents.length > 0 ? (
                <Grid container spacing={3}>
                  {userEvents.map((event) => (
                    <Grid item xs={12} sm={6} key={event.id}>
                      <EventCard event={event} />
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Paper
                  elevation={0}
                  sx={{
                    p: 6,
                    textAlign: 'center',
                    borderRadius: 3,
                    border: '2px dashed',
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                  }}
                >
                  <Restaurant sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    No Events Yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    You haven’t created any events yet. Start sharing your ideas!
                  </Typography>
                </Paper>
              )}
            </Grid>

            {/* Right: My Activity */}
            <Grid item xs={12} md={4}>
              {/* Rating Summary */}
              {myRatings.length > 0 && (
                <Paper elevation={3} sx={activityCard}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Star color="primary" />
                      <Typography variant="h6" fontWeight={600}>
                        Average Rating
                      </Typography>
                    </Box>
                    <Typography
                      variant="h2"
                      fontWeight={800}
                      sx={{
                        background: 'linear-gradient(90deg, #1e88e5, #1565c0)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {calculateAverageRating()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Based on {myRatings.length}{' '}
                      {myRatings.length === 1 ? 'rating' : 'ratings'}
                    </Typography>
                  </CardContent>
                </Paper>
              )}

              {/* My Ratings */}
              <ActivityList
                title="My Ratings"
                icon={<RateReview color="primary" />}
                count={myRatings.length}
                data={myRatings}
                renderItem={(rating) => (
                  <>
                    <Rating value={rating.score} readOnly size="small" />
                    <Typography
                      variant="body2"
                      color="primary.main"
                      component={Link}
                      to={`/event/${rating.event.id}`}
                      sx={linkStyle}
                    >
                      {rating.event.title}
                    </Typography>
                  </>
                )}
              />

              {/* My Comments */}
              <ActivityList
                title="My Comments"
                icon={<Comment color="primary" />}
                count={myComments.length}
                data={myComments}
                renderItem={(comment) => (
                  <>
                    <Typography
                      variant="body2"
                      sx={{
                        fontStyle: 'italic',
                        color: 'text.primary',
                        mb: 0.5,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      “{comment.content}”
                    </Typography>
                    <Typography
                      variant="caption"
                      component={Link}
                      to={`/event/${comment.event.id}`}
                      sx={linkStyle}
                    >
                      on {comment.event.title}
                    </Typography>
                  </>
                )}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Fade>
  );
};

// --- Helper Components and Styles ---

const chipGlass = {
  bgcolor: alpha('#fff', 0.2),
  color: 'white',
  fontWeight: 600,
  backdropFilter: 'blur(10px)',
};

const chipCount = {
  fontWeight: 600,
  borderRadius: 5,
  color: 'white',
  background: 'linear-gradient(90deg, #1e88e5, #1565c0)',
  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
};

const activityCard = {
  mb: 3,
  borderRadius: 3,
  bgcolor: 'white',
  overflow: 'hidden',
  boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
};

const linkStyle = {
  color: 'primary.main',
  textDecoration: 'none',
  fontWeight: 600,
  '&:hover': { textDecoration: 'underline' },
};

const ActivityList = ({ title, icon, count, data, renderItem }) => (
  <Box sx={{ mb: 4 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
      {icon}
      <Typography variant="h6" fontWeight={700}>
        {title}
      </Typography>
      <Chip label={count} size="small" sx={chipCount} />
    </Box>
    <Paper elevation={0} sx={{ borderRadius: 3, overflow: 'hidden', bgcolor: 'white' }}>
      <List disablePadding>
        {data.length > 0 ? (
          data.slice(0, 5).map((item, index) => (
            <React.Fragment key={item.id}>
              <ListItem
                sx={{
                  py: 2,
                  px: 2.5,
                  '&:hover': { bgcolor: alpha('#1976d2', 0.05) },
                }}
              >
                <ListItemText primary={<Box>{renderItem(item)}</Box>} />
              </ListItem>
              {index < data.length - 1 && index < 4 && <Divider component="li" />}
            </React.Fragment>
          ))
        ) : (
          <ListItem sx={{ py: 4, textAlign: 'center', display: 'block' }}>
            <ListItemText
              primary={
                <Typography color="text.secondary" variant="body2">
                  No {title.toLowerCase()} yet.
                </Typography>
              }
            />
          </ListItem>
        )}
      </List>
    </Paper>
  </Box>
);

export default Profile;
