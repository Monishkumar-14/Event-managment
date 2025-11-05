import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Rating,
  Box,
  Avatar,
  CardActionArea,
} from '@mui/material';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRadius: 3,
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        backgroundColor: '#fff',
        transition: 'transform 0.35s ease, box-shadow 0.35s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.15)',
        },
      }}
      elevation={0}
    >
      <CardActionArea
        component={Link}
        to={`/event/${event.id}`}
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          height: '100%',
        }}
      >
        {/* --- Image Section --- */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: 220, // FIXED HEIGHT FOR UNIFORMITY
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          <CardMedia
            component="img"
            image={
              event.imageUrl ||
              'https://placehold.co/600x400/EEE/31343C?text=Event+Image'
            }
            alt={event.title}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover', // FITS IMAGE PROPERLY
              transition: 'transform 0.6s ease',
              '&:hover': { transform: 'scale(1.08)' },
            }}
          />

          {/* Category Chip */}
          <Chip
            label={event.category || 'General'}
            size="small"
            sx={{
              position: 'absolute',
              top: 10,
              right: 10,
              bgcolor: 'rgba(255, 255, 255, 0.9)',
              fontWeight: 600,
              borderRadius: 1,
              textTransform: 'capitalize',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              backdropFilter: 'blur(5px)',
            }}
          />
        </Box>

        {/* --- Text Section --- */}
        <CardContent
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            p: 2.5,
            minHeight: 180, // MAKES CONTENT AREA EVEN
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            {/* Title */}
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                mb: 1,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.35,
                fontSize: '1.05rem',
              }}
            >
              {event.title}
            </Typography>

            {/* Description */}
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mb: 2,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.6,
                fontSize: '0.93rem',
              }}
            >
              {event.description}
            </Typography>
          </Box>

          {/* Author Info */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 'auto',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: 'primary.main',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  mr: 1,
                }}
              >
                {(event.username || 'U')[0].toUpperCase()}
              </Avatar>
              <Typography variant="body2" fontWeight={500} color="text.secondary">
                {event.username || 'Unknown'}
              </Typography>
            </Box>

            {/* Rating */}
            {typeof event.averageRating === 'number' && event.averageRating > 0 && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                <Rating
                  value={event.averageRating}
                  readOnly
                  precision={0.5}
                  size="small"
                  sx={{
                    color: '#FFC107',
                    transform: 'translateY(-1px)',
                  }}
                />
                <Typography
                  variant="body2"
                  fontWeight={600}
                  color="text.primary"
                  sx={{ letterSpacing: 0.3 }}
                >
                  {event.averageRating.toFixed(1)}
                </Typography>
              </Box>
            )}
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default EventCard;
