import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useColorMode } from '../ThemeContext';

// Links point to element IDs on the home page (set in App.jsx).
const navLinks = [
  { text: 'Home', id: 'home' },
  { text: 'Service', id: 'service' },
  { text: 'Features', id: 'features' },
  { text: 'Product', id: 'product' },
  { text: 'Blog', id: 'blog' },
  { text: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { mode, toggleColorMode } = useColorMode();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    // On non-home pages there's no 100vh Hero to scroll past, so treat as "scrolled" immediately.
    if (!isHome) {
      setScrolled(true);
      return;
    }
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight - 80);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  // Scrolls smoothly to a section on the home page. If we're on another route,
  // navigate home first, then scroll after the page has rendered.
  const scrollToSection = (id) => {
    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const navbarHeight = 64;
          const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 100);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const navbarHeight = 64;
    const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const handleNavClick = (id) => {
    setDrawerOpen(false);
    scrollToSection(id);
  };

  const goTo = (path) => {
    setDrawerOpen(false);
    navigate(path);
  };

  // Navbar background: matches Hero background (#F5F7FA / dark equivalent) until
  // the user scrolls past the Hero, then becomes white/dark like the rest of the page.
  const heroBg = mode === 'dark' ? '#1E1E1E' : '#F5F7FA';
  const pageBg = mode === 'dark' ? '#121212' : '#FFFFFF';
  const textColor = mode === 'dark' ? '#E0E0E0' : '#000000';

  // drawerContent is the content of the drawer
  const drawerContent = (
    <Box
      sx={{ width: 260, height: '100%', backgroundColor: pageBg, color: textColor }}
      role="presentation"
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
        <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: textColor }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        {navLinks.map((link) => (
          <ListItem key={link.id} disablePadding>
            <ListItemButton onClick={() => handleNavClick(link.id)}>
              <ListItemText primary={link.text} />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem disablePadding>
          <ListItemButton onClick={() => goTo('/login')}>
            <ListItemText primary="Login" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton onClick={() => goTo('/register')}>
            <ListItemText primary="Signup" />
          </ListItemButton>
        </ListItem>
      </List>
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
        <IconButton onClick={toggleColorMode} sx={{ color: textColor }}>
          {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Box>
    </Box>
  );

  return (
    // AppBar is a Material-UI component that provides a consistent navigation bar
    <AppBar
      elevation={scrolled ? 2 : 0}
      sx={{
        backgroundColor: scrolled ? pageBg : heroBg,
        transition: 'background-color 0.3s ease',
      }}
    >
      {/* Navbar section */}
      <Toolbar
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: { xs: 2, md: 6 },
          color: textColor,
        }}
      > 
        {/* Navbar section title */}
        <Typography
          variant="h6"
          sx={{ color: textColor, cursor: 'pointer' }}
          onClick={() => goTo('/')}
        >
          Nexcent
        </Typography>
        {/* Navbar section links */}
        {!isMobile && (
          <Box>
            {navLinks.map((link) => (
              <Button
                key={link.id}
                sx={{ color: textColor }}
                onClick={() => scrollToSection(link.id)}
              >
                {link.text}
              </Button>
            ))}
          </Box>
        )}
        {/* Navbar section login and signup */}
        {!isMobile ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button sx={{ color: textColor }} onClick={() => goTo('/login')}>
              Login
            </Button>
            <Button sx={{ color: textColor }} onClick={() => goTo('/register')}>
              Signup
            </Button>
            <IconButton onClick={toggleColorMode} sx={{ color: textColor }}>
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Box>
        ) : (
          <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: textColor }}>
            <MenuIcon />
          </IconButton>
        )}
      </Toolbar>
        {/* Navbar section drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        {drawerContent}
      </Drawer>
    </AppBar>
  );
}
