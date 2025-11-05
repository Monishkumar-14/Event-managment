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
  IconButton,
  Alert,
  Box,
  Chip,
  Avatar,
  Tooltip,
  Fade,
  Divider
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import {
  Delete as DeleteIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
  Restaurant as RestaurantIcon
} from '@mui/icons-material';
import axios from 'axios';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [currentUserId, setCurrentUserId] = useState(null);

  // Get current user ID
  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) setCurrentUserId(parseInt(userId, 10));
  }, []);

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users. You may not have permission.');
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Delete user
  const handleDeleteUser = async (userId) => {
    if (userId === currentUserId) {
      alert("You cannot delete your own admin account.");
      return;
    }
    if (window.confirm('Are you sure you want to delete this user permanently?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:8080/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers((prev) => prev.filter((user) => user.id !== userId));
      } catch (err) {
        setError('Failed to delete user.');
        console.error(err);
      }
    }
  };

  // Role Chip
  const getRoleChip = (role) => {
    const roleConfig = {
      ADMIN: {
        color: 'error',
        icon: <AdminIcon sx={{ fontSize: 16 }} />,
        label: 'Admin',
      },
      ORGANISER: {
        color: 'success',
        icon: <RestaurantIcon sx={{ fontSize: 16 }} />,
        label: 'Organiser',
      },
      USER: {
        color: 'primary',
        icon: <PersonIcon sx={{ fontSize: 16 }} />,
        label: 'User',
      },
    };
    const config = roleConfig[role] || roleConfig.USER;
    return (
      <Chip
        label={config.label}
        color={config.color}
        icon={config.icon}
        size="small"
        sx={{
          fontWeight: 600,
          px: 0.5,
          borderRadius: 1,
          letterSpacing: 0.3,
        }}
      />
    );
  };

  // User Avatar
  const getUserAvatar = (username) => (
    <Avatar
      sx={{
        width: 40,
        height: 40,
        bgcolor: '#1976d2',
        fontSize: '0.9rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
      }}
    >
      {username.substring(0, 2).toUpperCase()}
    </Avatar>
  );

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
            boxShadow: '0 6px 16px rgba(0,0,0,0.05)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 64,
                height: 64,
                borderRadius: '50%',
                bgcolor: '#e3f2fd',
                mr: 3,
                boxShadow: '0 3px 10px rgba(25,118,210,0.2)',
              }}
            >
              <AdminIcon sx={{ fontSize: 36, color: '#1976d2' }} />
            </Box>
            <Box>
              <Typography
                variant="h4"
                fontWeight={800}
                color="text.primary"
                sx={{ letterSpacing: 0.5 }}
              >
                Admin Dashboard
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Manage all registered users, roles, and accounts efficiently.
              </Typography>
            </Box>
          </Box>

          {error && (
            <Fade in={Boolean(error)}>
              <Alert
                severity="error"
                sx={{
                  mt: 2,
                  borderRadius: 2,
                  backgroundColor: '#fdecea',
                  color: '#d32f2f',
                  fontWeight: 500,
                }}
                onClose={() => setError('')}
              >
                {error}
              </Alert>
            </Fade>
          )}
        </Paper>

        {/* Users Table */}
        <Paper
          elevation={4}
          sx={{
            borderRadius: 3,
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
          }}
        >
          <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0', bgcolor: '#fafafa' }}>
            <Typography variant="h6" fontWeight={700}>
              All Users ({users.length})
            </Typography>
            <Typography variant="body2" color="text.secondary">
              View, manage, and delete user accounts
            </Typography>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f7f7f7' }}>
                  <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>
                    ID
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>
                    User
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>
                    Email
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>
                    Role
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontWeight: 700, color: 'text.secondary' }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {users.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                      <Typography variant="body1" color="text.secondary" fontWeight={500}>
                        No users found
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  users.map((user) => (
                    <TableRow
                      key={user.id}
                      sx={{
                        '&:last-child td': { border: 0 },
                        transition: 'background-color 0.25s ease',
                        '&:hover': { bgcolor: '#f9f9f9' },
                      }}
                    >
                      <TableCell>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          fontWeight={600}
                        >
                          #{user.id}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          {getUserAvatar(user.username)}
                          <RouterLink
                            to={`/admin/user/${user.id}/events`}
                            style={{
                              textDecoration: 'none',
                              color: '#1976d2',
                              fontWeight: 600,
                              fontSize: '0.9rem',
                            }}
                          >
                            {user.username}
                          </RouterLink>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {user.email}
                        </Typography>
                      </TableCell>
                      <TableCell>{getRoleChip(user.role)}</TableCell>
                      <TableCell align="right">
                        <Tooltip
                          title={
                            user.id === currentUserId
                              ? 'Cannot delete your own account'
                              : 'Delete user'
                          }
                        >
                          <span>
                            <IconButton
                              color="error"
                              onClick={() => handleDeleteUser(user.id)}
                              disabled={user.id === currentUserId}
                              sx={{
                                '&:hover': {
                                  bgcolor: 'rgba(211,47,47,0.08)',
                                },
                                transition: '0.2s ease',
                              }}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </span>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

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

export default AdminDashboard;
