import { Box, useTheme } from '@mui/material';
import { useColorMode } from '../ThemeContext';

/**
 * LoadingScreen
 * Full-screen overlay with a rotating spinner icon.
 * Shown for a fixed duration (controlled by the parent via `visible`)
 * before the actual site content appears.
 */
export default function LoadingScreen({ visible }) {
  const theme = useTheme();
  const { mode } = useColorMode();

  const bg = mode === 'dark' ? '#121212' : '#FFFFFF';

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bg,
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.5s ease',
      }}
    >
      <Box
        sx={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          border: '5px solid',
          borderColor: theme.palette.mode === 'dark' ? '#333333' : '#E0E0E0',
          borderTopColor: '#4CAF4F',
          animation: 'spin 0.8s linear infinite',
          '@keyframes spin': {
            '0%': { transform: 'rotate(0deg)' },
            '100%': { transform: 'rotate(360deg)' },
          },
        }}
      />
    </Box>
  );
}
