import { Box, Typography, TextField, Button, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Register() {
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
      {/*  Register section  */}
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
        {/*  Register section title  */}
        <Typography
          sx={{
            fontWeight: 'semibold',
            fontSize: '28px',
            color: theme.palette.text.primary,
            textAlign: 'center',
            mb: '8px',
          }}
        >
          Create your account
        </Typography>
        {/*  Register section description  */}
        <Typography
          sx={{
            fontSize: '14px',
            color: theme.palette.text.secondary,
            textAlign: 'center',
            mb: '32px',
          }}
        >
          Join My App and get started
        </Typography>
        {/*  Register section form  */}
        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <TextField label="Full name" variant="outlined" fullWidth />
          <TextField label="Email" type="email" variant="outlined" fullWidth />
          <TextField label="Password" type="password" variant="outlined" fullWidth />
          <TextField label="Confirm password" type="password" variant="outlined" fullWidth />
          {/*  Register section button  */}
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
            Sign up
          </Button>
        </Box>
        {/*  Register section forgot password  */}
        <Typography
          sx={{
            fontSize: '14px',
            color: theme.palette.text.secondary,
            textAlign: 'center',
            mt: '24px',
          }}
        >
          Already have an account?{' '}
          <Box
            component={Link}
            to="/login"
            sx={{ color: '#4CAF4F', fontWeight: 'bold', textDecoration: 'none' }}
          >
            Login
          </Box>
        </Typography>
      </Box>
    </Box>
  );
}
