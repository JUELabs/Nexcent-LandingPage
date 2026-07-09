import { Box, Typography, TextField, Button, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Login() {
  const theme = useTheme();
  const cardBg = theme.palette.mode === 'dark' ? '#1E1E1E' : '#F5F7FA';

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pt: { xs: 12, md: 10 },
        px: 2,
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/*  Login section  */}
      <Box
        sx={{
          width: '100%',
          maxWidth: '420px',
          backgroundColor: cardBg,
          borderRadius: '12px',
          p: { xs: 3, sm: 5 },
          boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        }}
      >
        {/*  Login section title  */}
        <Typography
          sx={{
            fontWeight: 'semibold',
            fontSize: '28px',
            color: theme.palette.text.primary,
            textAlign: 'center',
            mb: '8px',
          }}
        >
          Welcome back
        </Typography>
        {/*  Login section description  */}
        <Typography
          sx={{
            fontSize: '14px',
            color: theme.palette.text.secondary,
            textAlign: 'center',
            mb: '32px',
          }}
        >
          Log in to continue to My App
        </Typography>
        {/*  Login section form  */}
        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <TextField label="Email" type="email" variant="outlined" fullWidth />
          <TextField label="Password" type="password" variant="outlined" fullWidth />

          <Button
            variant="contained"
            fullWidth
            sx={{
              py: '12px',
              mt: '8px',
              backgroundColor: '#4CAF4F',
              color: '#FFFFFF',
              fontSize: '16px',
            }}
          >
            Login
          </Button>
        </Box>
        {/*  Login section forgot password  */}
        <Typography
          sx={{
            fontSize: '14px',
            color: theme.palette.text.secondary,
            textAlign: 'center',
            mt: '24px',
          }}
        >
          Don't have an account?{' '}
          <Box
            component={Link}
            to="/register"
            sx={{ color: '#4CAF4F', fontWeight: 'bold', textDecoration: 'none' }}
          >
            Sign up
          </Box>
        </Typography>
      </Box>
    </Box>
  );
}
