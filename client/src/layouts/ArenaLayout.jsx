// src/layouts/areaLayout.jsx
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  IconButton, 
  Drawer, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  Box, 
  Avatar, 
  Menu, 
  MenuItem,
  Badge,
  CircularProgress,
  useTheme,
  useMediaQuery,
  Paper,
  Divider,
  Chip,
  Snackbar,
  Alert
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Dashboard as DashboardIcon,
  Code as CodeIcon,
  EmojiEvents as EmojiEventsIcon,
  People as PeopleIcon,
  Analytics as AnalyticsIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  AccountCircle as AccountCircleIcon,
  ExitToApp as ExitToAppIcon,
  GitHub as GitHubIcon,
  VideogameAsset as DuelIcon,
  Psychology as AIIcon,
  Leaderboard as LeaderboardIcon,
  ArrowUpward as ArrowUpwardIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Circle as CircleIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';



// WebSocket connection for real-time updates
import { io } from 'socket.io-client';
// import { useSocket } from '../hooks/useSocket';
// import { useNotification } from '../hooks/useNotification';
// import { useAuth } from '../contexts/AuthContext';

// Styled Components
const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
  backdropFilter: 'blur(10px)',
  borderBottom: '1px solid rgba(255,255,255,0.1)',
  position: 'sticky',
  top: 0,
  zIndex: theme.zIndex.drawer + 1,
}));

const SidebarContainer = styled(Box)(({ theme }) => ({
  width: 280,
  height: '100vh',
  background: 'rgba(255,255,255,0.95)',
  backdropFilter: 'blur(20px)',
  borderRight: '1px solid rgba(0,0,0,0.05)',
  display: 'flex',
  flexDirection: 'column',
  position: 'fixed',
  top: 0,
  left: 0,
  zIndex: theme.zIndex.drawer,
  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
}));

const MainContent = styled(Box)(({ theme }) => ({
  marginLeft: 280,
  padding: theme.spacing(3),
  minHeight: '100vh',
  background: 'linear-gradient(180deg, #f5f7fa 0%, #c3cfe2 100%)',
  [theme.breakpoints.down('md')]: {
    marginLeft: 0,
  },
}));

const StatusIndicator = styled(CircleIcon)(({ status }) => ({
  fontSize: 12,
  color: status === 'online' ? '#4caf50' : 
         status === 'away' ? '#ff9800' : '#f44336',
  marginRight: 8,
  animation: status === 'online' ? 'pulse 2s infinite' : 'none',
  '@keyframes pulse': {
    '0%': { opacity: 1 },
    '50%': { opacity: 0.5 },
    '100%': { opacity: 1 },
  },
}));

const NavigationItem = styled(ListItem)(({ theme, active }) => ({
  borderRadius: 12,
  margin: '4px 12px',
  padding: '10px 16px',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  background: active ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
  color: active ? '#fff' : 'inherit',
  '&:hover': {
    background: active ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(102, 126, 234, 0.08)',
    transform: 'translateX(8px)',
  },
  '& .MuiListItemIcon-root': {
    color: active ? '#fff' : 'inherit',
    minWidth: 40,
  },
}));

// Area Layout Component
const AreaLayout = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const socket = useSocket();
  const { notifications, showNotification } = useNotification();

  // State Management
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [activeDuel, setActiveDuel] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Navigation Items
  const navigationItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: <DashboardIcon />, 
      path: '/dashboard',
      badge: 0
    },
    { 
      id: 'battle', 
      label: 'Duel Arena', 
      icon: <DuelIcon />, 
      path: '/arena',
      badge: activeDuel ? 'LIVE' : 0
    },
    { 
      id: 'problems', 
      label: 'Problems', 
      icon: <CodeIcon />, 
      path: '/problems',
      badge: 0
    },
    { 
      id: 'leaderboard', 
      label: 'Leaderboard', 
      icon: <LeaderboardIcon />, 
      path: '/leaderboard',
      badge: 0
    },
    { 
      id: 'ai-coach', 
      label: 'AI Coach', 
      icon: <AIIcon />, 
      path: '/ai-coach',
      badge: 'New'
    },
    { 
      id: 'community', 
      label: 'Community', 
      icon: <PeopleIcon />, 
      path: '/community',
      badge: 0
    },
    { 
      id: 'analytics', 
      label: 'Analytics', 
      icon: <AnalyticsIcon />, 
      path: '/analytics',
      badge: 0
    },
  ];

  // WebSocket Event Listeners
  useEffect(() => {
    if (!socket) return;

    // Real-time online users tracking
    socket.on('user:online', (count) => {
      setOnlineUsers(count);
    });

    // Match found notification
    socket.on('duel:matchFound', (data) => {
      showNotification('Match found! Starting duel...', 'success');
      setActiveDuel(data);
      navigate('/arena');
    });

    // AI Coaching suggestions
    socket.on('ai:suggestion', (suggestion) => {
      showNotification('AI Coach has a suggestion!', 'info');
    });

    // Achievement unlocked
    socket.on('achievement:unlocked', (achievement) => {
      showNotification(`🏆 Achievement Unlocked: ${achievement.name}`, 'success');
    });

    return () => {
      socket.off('user:online');
      socket.off('duel:matchFound');
      socket.off('ai:suggestion');
      socket.off('achievement:unlocked');
    };
  }, [socket, navigate, showNotification]);

  // User Menu Handlers
  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleNotificationOpen = (event) => setNotificationAnchor(event.currentTarget);
  const handleNotificationClose = () => setNotificationAnchor(null);

  // Navigation Handler
  const handleNavigate = (path) => {
    navigate(path);
    if (isMobile) setMobileOpen(false);
  };

  // Logout Handler
  const handleLogout = async () => {
    try {
      setLoading(true);
      await logout();
      navigate('/login');
      showNotification('Logged out successfully', 'info');
    } catch (error) {
      showNotification('Logout failed. Please try again.', 'error');
    } finally {
      setLoading(false);
      handleMenuClose();
    }
  };

  // Quick Action Buttons
  const quickActions = (
    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
      <Button
        variant="contained"
        color="secondary"
        startIcon={<DuelIcon />}
        onClick={() => navigate('/arena/waiting')}
        sx={{
          borderRadius: 50,
          px: 3,
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          '&:hover': {
            transform: 'scale(1.05)',
            boxShadow: '0 8px 25px rgba(245, 87, 108, 0.4)',
          },
          transition: 'all 0.3s ease',
        }}
      >
        Quick Duel
      </Button>
      <IconButton 
        color="inherit" 
        onClick={handleNotificationOpen}
        sx={{ 
          position: 'relative',
          '&:hover': { transform: 'scale(1.1)' },
          transition: 'transform 0.2s ease',
        }}
      >
        <Badge 
          badgeContent={notifications?.length || 0} 
          color="error"
          max={99}
          sx={{
            '& .MuiBadge-badge': {
              animation: 'pulse 2s infinite',
            },
          }}
        >
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
        <StatusIndicator status={user?.status || 'online'} />
        <Typography variant="body2" sx={{ mr: 1 }}>
          {onlineUsers} online
        </Typography>
      </Box>
      <IconButton 
        onClick={handleMenuOpen}
        sx={{ 
          padding: 0.5,
          '&:hover': { transform: 'scale(1.05)' },
          transition: 'transform 0.2s ease',
        }}
      >
        <Avatar 
          src={user?.avatar} 
          alt={user?.name}
          sx={{ 
            width: 40, 
            height: 40,
            border: '2px solid rgba(255,255,255,0.5)',
          }}
        />
        <KeyboardArrowDownIcon fontSize="small" sx={{ ml: 0.5 }} />
      </IconButton>
    </Box>
  );

  // User Dropdown Menu
  const userMenu = (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={handleMenuClose}
      PaperProps={{
        sx: {
          mt: 1.5,
          width: 280,
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          overflow: 'visible',
          '&:before': {
            content: '""',
            position: 'absolute',
            top: -8,
            right: 20,
            width: 16,
            height: 16,
            background: '#fff',
            transform: 'rotate(45deg)',
            borderTopLeftRadius: 4,
          },
        },
      }}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
    >
      <Box sx={{ p: 2, borderBottom: '1px solid #eee' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Avatar src={user?.avatar} sx={{ width: 56, height: 56, mr: 2 }}>
            {user?.name?.[0]}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              {user?.name}
            </Typography>
            <Chip 
              label={`ELO ${user?.elo || 1200}`} 
              size="small" 
              color="primary"
              sx={{ mt: 0.5, height: 20 }}
            />
          </Box>
        </Box>
        <Typography variant="body2" color="textSecondary">
          {user?.email}
        </Typography>
      </Box>
      <MenuItem onClick={() => { handleNavigate('/profile'); handleMenuClose(); }}>
        <AccountCircleIcon sx={{ mr: 2 }} /> Profile
      </MenuItem>
      <MenuItem onClick={() => { handleNavigate('/settings'); handleMenuClose(); }}>
        <SettingsIcon sx={{ mr: 2 }} /> Settings
      </MenuItem>
      <MenuItem onClick={() => { handleNavigate('/achievements'); handleMenuClose(); }}>
        <EmojiEventsIcon sx={{ mr: 2 }} /> Achievements
      </MenuItem>
      <Divider />
      <MenuItem onClick={handleLogout} disabled={loading}>
        <ExitToAppIcon sx={{ mr: 2 }} /> Logout
        {loading && <CircularProgress size={20} sx={{ ml: 2 }} />}
      </MenuItem>
    </Menu>
  );

  // Notification Menu
  const notificationMenu = (
    <Menu
      anchorEl={notificationAnchor}
      open={Boolean(notificationAnchor)}
      onClose={handleNotificationClose}
      PaperProps={{
        sx: {
          mt: 1.5,
          width: 380,
          maxHeight: 400,
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        },
      }}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
    >
      <Box sx={{ p: 2, borderBottom: '1px solid #eee' }}>
        <Typography variant="h6">Notifications</Typography>
      </Box>
      <Box sx={{ maxHeight: 300, overflowY: 'auto' }}>
        {notifications?.length > 0 ? (
          notifications.map((notification, index) => (
            <MenuItem key={index} onClick={handleNotificationClose}>
              <Box sx={{ py: 1 }}>
                <Typography variant="body2" fontWeight="medium">
                  {notification.title}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  {notification.timestamp}
                </Typography>
              </Box>
            </MenuItem>
          ))
        ) : (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="textSecondary">
              No new notifications
            </Typography>
          </Box>
        )}
      </Box>
    </Menu>
  );

  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <AnimatePresence>
        {(mobileOpen || !isMobile) && (
          <motion.div
            initial={{ x: isMobile ? -280 : 0 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{ position: 'fixed', height: '100vh', zIndex: 1200 }}
          >
            <SidebarContainer>
              {/* Header */}
              <Box sx={{ p: 3, borderBottom: '1px solid #eee' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CodeIcon sx={{ fontSize: 32, color: '#667eea', mr: 1.5 }} />
                    <Typography variant="h6" fontWeight="bold" sx={{ 
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>
                      CodeCollab
                    </Typography>
                  </Box>
                  {isMobile && (
                    <IconButton onClick={() => setMobileOpen(false)} size="small">
                      <CloseIcon />
                    </IconButton>
                  )}
                </Box>
                <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                  Arena v2.0.1
                </Typography>
              </Box>

              {/* Navigation */}
              <Box sx={{ flex: 1, overflowY: 'auto', py: 2 }}>
                <List>
                  {navigationItems.map((item) => (
                    <NavigationItem
                      key={item.id}
                      active={location.pathname === item.path}
                      onClick={() => handleNavigate(item.path)}
                    >
                      <ListItemIcon>{item.icon}</ListItemIcon>
                      <ListItemText 
                        primary={item.label}
                        primaryTypographyProps={{ 
                          fontWeight: location.pathname === item.path ? 'bold' : 'medium',
                        }}
                      />
                      {item.badge && (
                        <Chip 
                          label={item.badge} 
                          size="small" 
                          color={item.badge === 'LIVE' ? 'error' : 'primary'}
                          sx={{ 
                            height: 20,
                            '& .MuiChip-label': { px: 1, fontSize: '0.65rem' },
                            animation: item.badge === 'LIVE' ? 'pulse 1.5s infinite' : 'none',
                          }}
                        />
                      )}
                    </NavigationItem>
                  ))}
                </List>
              </Box>

              {/* Footer */}
              <Box sx={{ p: 2, borderTop: '1px solid #eee' }}>
                <Paper sx={{ p: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: 2 }}>
                  <Typography variant="caption" sx={{ color: '#fff', display: 'block' }}>
                    🚀 Premium AI Coach
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    Upgrade for advanced insights
                  </Typography>
                  <Button 
                    variant="contained" 
                    size="small" 
                    sx={{ mt: 1, background: '#fff', color: '#667eea', '&:hover': { background: '#f5f5f5' } }}
                    fullWidth
                  >
                    Upgrade Now
                  </Button>
                </Paper>
              </Box>
            </SidebarContainer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <MainContent>
        {/* App Bar */}
        <StyledAppBar position="sticky">
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {isMobile && (
                <IconButton
                  color="inherit"
                  edge="start"
                  onClick={() => setMobileOpen(true)}
                  sx={{ mr: 2 }}
                >
                  <MenuIcon />
                </IconButton>
              )}
              <Typography variant="h6" noWrap component="div">
                {navigationItems.find(item => item.path === location.pathname)?.label || 'Dashboard'}
              </Typography>
            </Box>
            {quickActions}
          </Toolbar>
        </StyledAppBar>

        {/* Page Content */}
        <Box sx={{ mt: 3 }}>
          <Suspense fallback={
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
              <CircularProgress />
            </Box>
          }>
            <Outlet />
          </Suspense>
        </Box>
      </MainContent>

      {/* User Menu */}
      {userMenu}
      {notificationMenu}

      {/* Loading Overlay */}
      {loading && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.3)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {/* Global Snackbar */}
      <Snackbar
        open={!!showNotification}
        autoHideDuration={6000}
        onClose={() => {}}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="info" sx={{ width: '100%' }}>
          {showNotification?.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AreaLayout;