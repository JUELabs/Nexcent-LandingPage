import {
  Box,
  Typography,
  Button,
  TextField,
  useTheme,
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import GitHubIcon from '@mui/icons-material/GitHub';

// Links that map to a real section on the home page use { id }.
// Links with no matching section fall through to Coming Soon.
const companyLinks = [
  { text: 'About us' }, // no section -> Coming Soon
  { text: 'Contact us', id: 'contact' },
  { text: 'Blog', id: 'blog' },
  { text: 'Product', id: 'product' },
];

// supportLinks are links that map to a real section on the home page use { id }.
// Links with no matching section fall through to Coming Soon.
const supportLinks = [
  { text: 'FAQ' },
  { text: 'Help center' },
  { text: 'Terms of service' },
  { text: 'Status' },
  { text: 'Legal' },
];

export default function Footer() {
  // theme context
  const theme = useTheme();
  const topBg = theme.palette.mode === 'dark' ? '#1E1E1E' : '#F5F7FA';
  const darkBandBg = theme.palette.mode === 'dark' ? '#0D0D0D' : '#263238';
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  // handleLinkClick is a function that handles click events on links
  const handleLinkClick = (link) => {
    if (!link.id) {
      navigate('/coming-soon');
      return;
    }
    if (!isHome) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(link.id);
        if (el) {
          const navbarHeight = 64;
          const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 100);
      return;
    }
    const el = document.getElementById(link.id);
    if (!el) return;
    const navbarHeight = 64;
    const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <Box
      sx={{
        background: topBg,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '60px',
        pt: '64px',
        mt: { xs: '60px', md: '150px' },
      }}
    >
      {/* Footer section */}
      <Box sx={{ textAlign: 'center', px: 2 }}>
        {/* Footer section title */}
        <Typography
          sx={{
            fontWeight: 'semibold',
            fontSize: { xs: '32px', md: '64px' },
            color: theme.palette.text.primary,
            lineHeight: { xs: '40px', md: '76px' },
            mb: '8px',
            width: { xs: '100%', md: '661px' },
            maxWidth: '100%',
          }}
        >
          Pellentesque suscipit fringilla libero eu.
        </Typography>
        {/* Footer section button */}
        <Button
          variant="contained"
          onClick={() => handleLinkClick({ id: 'contact' })}
          sx={{
            px: '32px',
            py: '14px',
            mt: '10px',
            backgroundColor: '#4CAF4F',
            color: '#FFFFFF',
            fontSize: '16px',
          }}
        >
          Contact us
        </Button>
      </Box>
      {/* Footer section */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          flexWrap: 'wrap',
          alignItems: { xs: 'center', md: 'flex-start' },
          justifyContent: 'center',
          gap: { xs: '40px', md: '60px' },
          width: '100%',
          backgroundColor: darkBandBg,
          px: { xs: 3, sm: 6, md: '80px' },
          py: { xs: 6, md: '64px' },
          textAlign: { xs: 'center', md: 'left' },
        }}
      >
        {/* Footer section My App */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            alignItems: { xs: 'center', md: 'flex-start' },
          }}
        >
          {/* Footer section My App title */}
          <Typography
            sx={{
              fontWeight: 'bold',
              fontSize: '36px',
              color: '#FFFFFF',
              lineHeight: '44px',
              mb: '8px',
            }}
          >
            Nexcent
          </Typography>
          {/* Footer section My App description */}
          <Typography
            sx={{
              fontWeight: 'regular',
              fontSize: '16px',
              color: '#FFFFFF',
              lineHeight: '24px',
            }}
          >
            © 2023 My-App. All rights reserved.
          </Typography>
          <Box>
            <Button><FacebookIcon sx={{ color: '#FFFFFF' }} /></Button>
            <Button><InstagramIcon sx={{ color: '#FFFFFF' }} /></Button>
            <Button><TwitterIcon sx={{ color: '#FFFFFF' }} /></Button>
            <Button><LinkedInIcon sx={{ color: '#FFFFFF' }} /></Button>
            <Button><YouTubeIcon sx={{ color: '#FFFFFF' }} /></Button>
            <Button><GitHubIcon sx={{ color: '#FFFFFF' }} /></Button>
          </Box>
        </Box>
        <Box>
          {/* Footer section Company title */}
          <Typography
            sx={{
              fontWeight: 'bold',
              fontSize: '28px',
              color: '#FFFFFF',
              lineHeight: '40px',
              mb: '8px',
            }}
          >
            Company
          </Typography>
          {/* Footer section Company links */}
          {/* Each link has a text and a handleLinkClick function */}
          {companyLinks.map((link) => (
            <Typography
              key={link.text}
              onClick={() => handleLinkClick(link)}
              sx={{ color: '#FFFFFF', cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
            >
              {link.text}
            </Typography>
          ))}
        </Box>
        <Box>
          {/* Footer section Support title */}
          <Typography
            sx={{
              fontWeight: 'bold',
              fontSize: '28px',
              color: '#FFFFFF',
              lineHeight: '40px',
              mb: '8px',
            }}
          >
            Support
          </Typography>
          {/* Footer section Support links */}
          {/* Each link has a text and a handleLinkClick function */}
          {supportLinks.map((link) => (
            <Typography
              key={link.text}
              onClick={() => handleLinkClick(link)}
              sx={{ color: '#FFFFFF', cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
            >
              {link.text}
            </Typography>
          ))}
        </Box>
        {/* Footer section social */}
        <Box sx={{ width: { xs: '100%', sm: '260px' }, maxWidth: '100%' }}>
          {/* Footer section social title */}
          <Typography
            sx={{
              fontWeight: 'bold',
              fontSize: '28px',
              color: '#FFFFFF',
              lineHeight: '40px',
              mb: '8px',
            }}
          >
            Stay up to date
          </Typography>
          {/* Footer section contact form */}
          <TextField
            label="Your email address"
            variant="outlined"
            fullWidth
            sx={{
              backgroundColor: '#FFFFFF',
              borderRadius: '4px',
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
