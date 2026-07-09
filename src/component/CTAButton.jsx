import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

/**
 * CTAButton
 * Drop-in replacement for MUI's <Button>. Same props/styling API,
 * but clicking it always navigates to /coming-soon.
 * Used across Hero, Service, Features, Products, Blog —
 * NOT used in the Footer (per requirements).
 */
export default function CTAButton({ children, sx, ...rest }) {
  const navigate = useNavigate();

  return (
    <Button
      variant="contained"
      onClick={() => navigate('/coming-soon')}
      sx={{
        px: '32px',
        py: '14px',
        mt: '10px',
        backgroundColor: '#4CAF4F',
        color: '#FFFFFF',
        fontSize: '16px',
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Button>
  );
}
