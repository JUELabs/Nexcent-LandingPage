import { Box, Typography, Button, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

export default function ComingSoon() {
  const theme = useTheme();

  return (
    // background color is the same as the hero background

    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: 3,
        pt: { xs: 12, md: 10 },
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* RocketLaunchIcon is a Material-UI icon */}
      <RocketLaunchIcon sx={{ fontSize: '72px', color: '#4CAF4F', mb: '24px' }} />
      {/* ComingSoon title */}
      <Typography
        sx={{
          fontWeight: 'semibold',
          fontSize: { xs: '32px', md: '48px' },
          color: theme.palette.text.primary,
          mb: '16px',
        }}
      >
        Coming Soon
      </Typography>
      {/* ComingSoon description */}
      <Typography
        sx={{
          fontSize: '16px',
          color: theme.palette.text.secondary,
          maxWidth: '500px',
          mb: '32px',
        }}
      >
        We're working hard to bring this feature to life. Stay tuned — it'll
        be worth the wait!
      </Typography>
      {/* ComingSoon button */}
      <Button
        component={Link}
        to="/"
        variant="contained"
        sx={{
          px: '32px',
          py: '14px',
          backgroundColor: '#4CAF4F',
          color: '#FFFFFF',
          fontSize: '16px',
        }}
      >
        Back to Home
      </Button>
    </Box>
  );
}
