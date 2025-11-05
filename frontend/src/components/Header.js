import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Box,
  Tooltip,
  Divider,
  ListItemIcon,
  ListItemText,
  Avatar,
  useMediaQuery,
  Fade,
} from '@mui/material';
import {
  AdminPanelSettings,
  Person,
  Logout,
  Login,
  AppRegistration,
  Restaurant,
  Menu as MenuIcon,
  Dashboard, // <-- ADDED
} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Authentication logic
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');
  const username = localStorage.getItem('username');
  const isLoggedIn = !!token;
  const isAdmin = isLoggedIn && userRole === 'ROLE_ADMIN';
  const isOrganiser = isLoggedIn && userRole === 'ROLE_ORGANISER'; // <-- ADDED
  const isOrganiserOrAdmin =
    isLoggedIn && (userRole === 'ROLE_ORGANISER' || userRole === 'ROLE_ADMIN');

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);

  const handleMenuClick = (path) => {
    navigate(path);
    handleClose();
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    handleClose();
    setMobileMenuOpen(false);
  };

  const getUserInitials = () => {
    if (!username) return 'U';
    return username
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <AppBar
      position="sticky"
      elevation={3}
      sx={{
        background: theme.palette.mode === 'dark' ? '#121212' : '#ffffff',
        color: theme.palette.mode === 'dark' ? '#fff' : '#000',
        borderBottom: theme.palette.mode === 'dark'
          ? '1px solid #2c2c2c'
          : '1px solid #e0e0e0',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s ease',
      }}
    >
      <Toolbar sx={{ py: 1, px: { xs: 2, sm: 4 } }}>
        {/* Logo */}
        <Box
          component={Link}
          to="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            gap: 1.2,
          }}
        >
          <Restaurant sx={{ fontSize: 30, color: '#1976d2' }} />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              background: 'linear-gradient(90deg, #1e88e5, #1565c0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: 0.7,
            }}
          >
            EventEase Platform
          </Typography>
        </Box>

        {/* Spacer */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Desktop Navigation */}
        {!isMobile && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              color="inherit"
              component={Link}
              to="/"
              sx={{
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1rem',
                position: 'relative',
                '&:after': {
                  content: '""',
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: 0,
                  height: 2,
                  bgcolor: '#1976d2',
                  transition: 'width 0.3s ease',
                },
                '&:hover:after': { width: '100%' },
              }}
            >
              Home
            </Button>

            {isOrganiserOrAdmin && (
              <Button
                color="inherit"
                component={Link}
                to="/create-event"
                sx={{
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '1rem',
                  position: 'relative',
                  '&:after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: 0,
                    height: 2,
                    bgcolor: '#1976d2',
                    transition: 'width 0.3s ease',
                  },
                  '&:hover:after': { width: '100%' },
                }}
              >
                Create Event
              </Button>
            )}

            {/* Login / Account */}
            {isLoggedIn ? (
              <Tooltip title="Account" arrow>
                <IconButton onClick={handleMenu}>
                  <Avatar
                    sx={{
                      width: 38,
                      height: 38,
                      bgcolor: '#1976d2',
                      color: 'white',
                      fontWeight: 700,
                      transition: 'transform 0.2s ease',
                      '&:hover': { transform: 'scale(1.1)' },
                    }}
                  >
                    {getUserInitials()}
                  </Avatar>
                </IconButton>
              </Tooltip>
            ) : (
              <Button
                component={Link}
                to="/login"
                sx={{
                  background: 'linear-gradient(90deg, #1e88e5, #1565c0)',
                  color: 'white',
                  px: 3,
                  py: 1,
                  borderRadius: 3,
                  fontWeight: 700,
                  textTransform: 'none',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0 6px 14px rgba(0,0,0,0.2)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Login
              </Button>
            )}
          </Box>
        )}

        {/* Mobile Menu Icon */}
        {isMobile && (
          <IconButton onClick={toggleMobileMenu}>
            <MenuIcon sx={{ fontSize: 30, color: '#1565c0' }} />
          </IconButton>
        )}
      </Toolbar>

      {/* Mobile Menu Slide-down */}
      {isMobile && (
        <Fade in={mobileMenuOpen} timeout={300}>
          <Box
            sx={{
              backgroundColor: theme.palette.background.paper,
              px: 2,
              py: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
              borderTop: '1px solid #e0e0e0',
            }}
          >
            <Button
              component={Link}
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              sx={{
                justifyContent: 'flex-start',
                color: '#1976d2',
                fontWeight: 600,
                textTransform: 'none',
              }}
            >
              Home
            </Button>

            {isOrganiserOrAdmin && (
              <Button
                component={Link}
                to="/create-event"
                onClick={() => setMobileMenuOpen(false)}
                sx={{
                  justifyContent: 'flex-start',
                  color: '#1976d2',
                  fontWeight: 600,
                  textTransform: 'none',
                }}
              >
                Create Event
              </Button>
            )}

            {isLoggedIn ? (
              <>
                {/* --- UPDATED --- */}
                {isAdmin && (
                  <Button
                    onClick={() => handleMenuClick('/admin')}
                    sx={{ justifyContent: 'flex-start', color: '#1565c0' }}
                  >
                    Admin Dashboard
                  </Button>
                )}
                {isOrganiserOrAdmin && (
                  <Button
                    onClick={() => handleMenuClick('/organiser-dashboard')}
                    sx={{ justifyContent: 'flex-start', color: '#1565c0' }}
                  >
                    Organiser Dashboard
                  </Button>
                )}
                {/* --- END UPDATE --- */}
                <Button
                  onClick={() => handleMenuClick('/profile')}
                  sx={{ justifyContent: 'flex-start', color: '#1565c0' }}
                >
                  Profile
                </Button>
                <Button
                  onClick={handleLogout}
                  sx={{
                    justifyContent: 'flex-start',
                    color: '#d32f2f',
                    fontWeight: 600,
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  component={Link}
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  sx={{
                    justifyContent: 'flex-start',
                    color: '#1565c0',
                    fontWeight: 600,
                  }}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  sx={{
                    justifyContent: 'flex-start',
                    color: '#1565c0',
                    fontWeight: 600,
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </Box>
        </Fade>
      )}

      {/* Account Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        TransitionComponent={Fade}
        PaperProps={{
          elevation: 5,
          sx: {
            mt: 1.5,
            borderRadius: 2,
            minWidth: 220, // Increased width
            overflow: 'visible',
            backdropFilter: 'blur(10px)',
            backgroundColor:
              theme.palette.mode === 'dark' ? '#1f1f1f' : 'rgba(255,255,255,0.95)',
            '&::before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor:
                theme.palette.mode === 'dark' ? '#1f1f1f' : 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
      >
        {isLoggedIn ? (
          <>
            <MenuItem sx={{ '&:hover': { bgcolor: 'transparent' } }}>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  mr: 1.5,
                  bgcolor: '#1976d2',
                  color: 'white',
                  fontWeight: 600,
                }}
              >
                {getUserInitials()}
              </Avatar>
              <ListItemText
                primary={<Typography fontWeight={600}>{username}</Typography>}
                secondary={
                  <Typography
                    variant="caption"
                    sx={{ color: 'text.secondary', fontWeight: 500 }}
                  >
                    {userRole === 'ROLE_ADMIN'
                      ? 'Administrator'
                      : userRole === 'ROLE_ORGANISER'
                      ? 'Organiser'
                      : 'User'}
                  </Typography>
                }
              />
            </MenuItem>
            <Divider />
            {/* --- UPDATED --- */}
            {isAdmin && (
              <MenuItem onClick={() => handleMenuClick('/admin')}>
                <ListItemIcon>
                  <AdminPanelSettings fontSize="small" color="primary" />
                </ListItemIcon>
                <ListItemText primary="Admin Dashboard" />
              </MenuItem>
            )}
            {/* Show for Organiser, but hide for Admin (since they have their own) */}
            {isOrganiser && !isAdmin && (
              <MenuItem onClick={() => handleMenuClick('/organiser-dashboard')}>
                <ListItemIcon>
                  <Dashboard fontSize="small" color="primary" />
                </ListItemIcon>
                <ListItemText primary="Organiser Dashboard" />
              </MenuItem>
            )}
            {/* --- END UPDATE --- */}
            <MenuItem onClick={() => handleMenuClick('/profile')}>
              <ListItemIcon>
                <Person fontSize="small" color="action" />
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <Logout fontSize="small" color="error" />
              </ListItemIcon>
              <ListItemText>
                <Typography color="error" fontWeight={600}>
                  Logout
                </Typography>
              </ListItemText>
            </MenuItem>
          </>
        ) : (
          <>
            <MenuItem onClick={() => handleMenuClick('/login')}>
              <ListItemIcon>
                <Login fontSize="small" color="primary" />
              </ListItemIcon>
              <ListItemText primary="Login" />
            </MenuItem>
            <MenuItem onClick={() => handleMenuClick('/register')}>
              <ListItemIcon>
                <AppRegistration fontSize="small" color="action" />
              </ListItemIcon>
              <ListItemText primary="Register" />
            </MenuItem>
          </>
        )}
      </Menu>
    </AppBar>
  );
};

export default Navbar;