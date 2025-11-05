import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Box,
  Chip,
  Rating,
  Button,
  TextField,
  List,
  ListItem,
  ListItemText,
  Divider,
  Paper,
  IconButton,
  CircularProgress,
  Avatar,
  CardMedia,
  Grid,
  Tooltip,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  PersonAdd,
  PersonRemove,
  AccessTime as AccessTimeIcon,
  Star as StarIcon,
  Comment as CommentIcon,
  ArrowBack as ArrowBackIcon,
  MenuBook as MenuBookIcon,
  Kitchen as KitchenIcon,
  Event as EventIcon,
} from '@mui/icons-material';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [userRating, setUserRating] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [currentUser, setCurrentUser] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const userRole = localStorage.getItem('role');
    const token = localStorage.getItem('token');
    if (userId && userRole && token)
      setCurrentUser({ id: parseInt(userId, 10), role: userRole, token });
  }, []);

  const fetchEvent = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:8080/api/events/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setEvent(res.data);
    } catch (err) {
      console.error(err);
    }
  }, [id]);

  const fetchComments = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/events/${id}/comments`);
      setComments(res.data);
    } catch (err) {
      console.error(err);
    }
  }, [id]);

  const fetchAverageRating = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/events/${id}/ratings/average`);
      setAverageRating(res.data.averageRating);
    } catch (err) {
      console.error(err);
    }
  }, [id]);

  const checkFollowStatus = useCallback(async (organiserId) => {
    if (!currentUser) return;
    try {
      const res = await axios.get(`http://localhost:8080/api/follow/${organiserId}/status`, {
        headers: { Authorization: `Bearer ${currentUser.token}` },
      });
      setIsFollowing(res.data.isFollowing);
    } catch (err) {
      console.error(err);
    }
  }, [currentUser]);

  useEffect(() => {
    const loadAll = async () => {
      setIsLoading(true);
      await Promise.all([fetchEvent(), fetchComments(), fetchAverageRating()]);
      setIsLoading(false);
    };
    loadAll();
  }, [fetchEvent, fetchComments, fetchAverageRating]);

  useEffect(() => {
    if (event && currentUser && event.user.id !== currentUser.id)
      checkFollowStatus(event.user.id);
  }, [event, currentUser, checkFollowStatus]);

  const handleRatingChange = async (_, newValue) => {
    if (!currentUser) return alert('Please log in to rate.');
    try {
      await axios.post(
        `http://localhost:8080/api/events/${id}/ratings`,
        { score: newValue },
        { headers: { Authorization: `Bearer ${currentUser.token}` } }
      );
      setUserRating(newValue);
      fetchAverageRating();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCommentSubmit = async () => {
    if (!newComment.trim()) return;
    if (!currentUser) return alert('Please log in to comment.');
    try {
      await axios.post(
        `http://localhost:8080/api/events/${id}/comments`,
        { content: newComment },
        { headers: { Authorization: `Bearer ${currentUser.token}` } }
      );
      setNewComment('');
      fetchComments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteEvent = async () => {
    if (window.confirm('Delete this event permanently?')) {
      try {
        await axios.delete(`http://localhost:8080/api/events/${id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` },
        });
        navigate('/');
      } catch (err) {
        alert('Failed to delete event.');
      }
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Delete this comment?')) {
      try {
        await axios.delete(`http://localhost:8080/api/events/${id}/comments/${commentId}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` },
        });
        fetchComments();
      } catch (err) {
        alert('Failed to delete comment.');
      }
    }
  };

  const handleFollowToggle = async () => {
    if (!currentUser) return alert('Please log in to follow.');
    const organiserId = event.user.id;
    try {
      if (isFollowing) {
        await axios.delete(`http://localhost:8080/api/follow/${organiserId}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` },
        });
        setIsFollowing(false);
      } else {
        await axios.post(`http://localhost:8080/api/follow/${organiserId}`, {}, {
          headers: { Authorization: `Bearer ${currentUser.token}` },
        });
        setIsFollowing(true);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update follow status.');
    }
  };

  if (isLoading || !event)
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          bgcolor: '#f5f5f5',
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );

  const isAuthorOrAdmin =
    currentUser && (currentUser.id === event.user?.id || currentUser.role === 'ROLE_ADMIN');
  const canFollow =
    currentUser && event.user?.id && currentUser.id !== event.user?.id;

  return (
    <Box sx={{ bgcolor: '#f4f6f8', py: 4, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Button
          onClick={() => navigate(-1)}
          startIcon={<ArrowBackIcon />}
          sx={{
            mb: 3,
            textTransform: 'none',
            fontWeight: 600,
            color: 'primary.main',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          Back
        </Button>

        {/* HERO */}
        <Paper elevation={5} sx={{ borderRadius: 3, mb: 4, overflow: 'hidden' }}>
          {event.imageUrl && (
            <CardMedia
              component="img"
              image={event.imageUrl}
              alt={event.title}
              sx={{ height: { xs: 250, md: 400 }, objectFit: 'cover' }}
            />
          )}
          <Box sx={{ p: { xs: 3, sm: 5 } }}>
            <Chip
              label={event.category}
              color="primary"
              size="small"
              sx={{ fontWeight: 600, mb: 1 }}
            />
            <Typography variant="h4" fontWeight={800} gutterBottom>
              {event.title}
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                flexWrap: 'wrap',
                mb: 2,
              }}
            >
              <Avatar
                sx={{
                  bgcolor: 'primary.main',
                  width: 44,
                  height: 44,
                  fontWeight: 600,
                }}
              >
                {event.user.username.substring(0, 2).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Organised by
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {event.user.username}
                </Typography>
              </Box>
              {canFollow && (
                <Button
                  variant={isFollowing ? 'contained' : 'outlined'}
                  size="small"
                  startIcon={isFollowing ? <PersonRemove /> : <PersonAdd />}
                  onClick={handleFollowToggle}
                  sx={{ ml: 'auto', textTransform: 'none', fontWeight: 600 }}
                >
                  {isFollowing ? 'Registered!' : 'Register it'}
                </Button>
              )}
              {isAuthorOrAdmin && (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Tooltip title="Edit event">
                    <IconButton
                      component={Link}
                      to={`/edit-event/${id}`}
                      color="primary"
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete event">
                    <IconButton color="error" onClick={handleDeleteEvent}>
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              )}
            </Box>
          </Box>
        </Paper>

        <Grid container spacing={4}>
          {/* LEFT */}
          <Grid item xs={12} md={8}>
            <Section icon={<EventIcon />} title="Description" text={event.description} />
            <Section
              icon={<KitchenIcon />}
              title="Event Details / Requirements"
              customContent={
                <List dense>
                  {event.ingredients
                    .split('\n')
                    .filter((i) => i.trim())
                    .map((line, idx) => (
                      <ListItem key={idx} disablePadding>
                        <ListItemText
                          primary={`• ${line}`}
                          primaryTypographyProps={{
                            variant: 'body2',
                            color: 'text.secondary',
                          }}
                        />
                      </ListItem>
                    ))}
                </List>
              }
            />
            <Section
              icon={<MenuBookIcon />}
              title="Schedule / Instructions"
              text={event.instructions}
            />
            {event.videoUrl && (
              <Section
                title="Video"
                customContent={
                  <Box
                    sx={{
                      borderRadius: 2,
                      overflow: 'hidden',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    }}
                  >
                    <video controls width="100%">
                      <source src={event.videoUrl} type="video/mp4" />
                    </video>
                  </Box>
                }
              />
            )}
          </Grid>

          {/* RIGHT SECTION — Ratings and Comments side-by-side */}
<Grid item xs={12} md={4}>
  <Box
    sx={{
      display: 'flex',
      flexDirection: { xs: 'column', lg: 'row' }, // Stack on small screens, side-by-side on large
      gap: 2,
      alignItems: 'flex-start',
      width: '100%',
    }}
  >
    {/* Rating Box */}
    <Box sx={{ flex: 1, minWidth: { xs: '100%', lg: '50%' } }}>
      <SidebarRating
        averageRating={averageRating}
        userRating={userRating}
        handleRatingChange={handleRatingChange}
        currentUser={currentUser}
      />
    </Box>

    {/* Comments Box */}
    <Box sx={{ flex: 1, minWidth: { xs: '100%', lg: '50%' } }}>
      <SidebarComments
        comments={comments}
        newComment={newComment}
        setNewComment={setNewComment}
        handleCommentSubmit={handleCommentSubmit}
        handleDeleteComment={handleDeleteComment}
        currentUser={currentUser}
      />
    </Box>
  </Box>
</Grid>

        </Grid>
      </Container>
    </Box>
  );
};

// Small Section Component
const Section = ({ icon, title, text, customContent }) => (
  <Paper elevation={3} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
    <Typography
      variant="h6"
      fontWeight={700}
      sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}
    >
      {icon}
      {title}
    </Typography>
    {text ? (
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ lineHeight: 1.7, whiteSpace: 'pre-line' }}
      >
        {text}
      </Typography>
    ) : (
      customContent
    )}
  </Paper>
);

// Rating Sidebar
const SidebarRating = ({ averageRating, userRating, handleRatingChange, currentUser }) => (
  <Paper elevation={3} sx={{ p: 3, mb: 3, borderRadius: 2, position: 'sticky', top: 90 }}>
    <Box sx={{ textAlign: 'center' }}>
      <StarIcon sx={{ color: '#ffc107', fontSize: 40 }} />
      <Typography variant="h6" fontWeight={700}>
        Rate Event
      </Typography>
      <Typography variant="h3" fontWeight={800} color="primary" sx={{ mt: 1 }}>
        {averageRating.toFixed(1)}
      </Typography>
      <Rating value={averageRating} readOnly precision={0.5} size="large" />
      <Divider sx={{ my: 2 }} />
      <Typography variant="body2" fontWeight={600}>
        Your Rating
      </Typography>
      <Rating
        value={userRating}
        onChange={handleRatingChange}
        size="large"
        disabled={!currentUser}
        sx={{ mb: 1 }}
      />
      {!currentUser && (
        <Typography variant="caption" color="text.secondary">
          Log in to rate
        </Typography>
      )}
    </Box>
  </Paper>
);

// Comments Sidebar
const SidebarComments = ({
  comments,
  newComment,
  setNewComment,
  handleCommentSubmit,
  handleDeleteComment,
  currentUser,
}) => (
  <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      <CommentIcon color="primary" />
      <Typography variant="h6" fontWeight={700} sx={{ ml: 1 }}>
        Comments ({comments.length})
      </Typography>
    </Box>
    <TextField
      fullWidth
      multiline
      rows={3}
      placeholder={
        currentUser ? 'Share your thoughts...' : 'Please log in to comment'
      }
      value={newComment}
      onChange={(e) => setNewComment(e.target.value)}
      disabled={!currentUser}
      sx={{ mb: 2, bgcolor: '#fafafa' }}
    />
    <Button
      fullWidth
      variant="contained"
      disabled={!currentUser || !newComment.trim()}
      onClick={handleCommentSubmit}
      sx={{ mb: 3, textTransform: 'none', fontWeight: 600 }}
    >
      Post Comment
    </Button>
    <Divider sx={{ mb: 2 }} />
    <List sx={{ maxHeight: 400, overflowY: 'auto' }}>
      {comments.length === 0 ? (
        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
          sx={{ py: 4 }}
        >
          No comments yet.
        </Typography>
      ) : (
        comments.map((c, i) => (
          <Box key={c.id}>
            {i > 0 && <Divider sx={{ my: 2 }} />}
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Avatar
                sx={{ width: 34, height: 34, bgcolor: 'primary.light', fontWeight: 600 }}
              >
                {c.user.username.substring(0, 2).toUpperCase()}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" fontWeight={600}>
                  {c.user.username}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {new Date(c.createdAt).toLocaleDateString()}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5, lineHeight: 1.6 }}
                >
                  {c.content}
                </Typography>
              </Box>
              {(currentUser &&
                (currentUser.id === c.user.id || currentUser.role === 'ROLE_ADMIN')) && (
                <Tooltip title="Delete">
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleDeleteComment(c.id)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            </Box>
          </Box>
        ))
      )}
    </List>
  </Paper>
);

export default EventDetail;
