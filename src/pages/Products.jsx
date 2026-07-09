import { Box, Typography, useTheme } from '@mui/material';
import logoOne from '/src/assets/product/Logo-1.png';
import logoTwo from '/src/assets/product/Logo-2.png';
import logoThr from '/src/assets/product/Logo-3.png';
import logoFou from '/src/assets/product/Logo-4.png';
import logoFiv from '/src/assets/product/Logo-5.png';
import logoSix from '/src/assets/product/Logo-6.png';
import arrow from '/src/assets/product/Right.png';
import productImg from '/src/assets/product/product.png';
import CTAButton from '../component/CTAButton';

// logos are images that represent the logos of the companies
const logos = [logoOne, logoTwo, logoThr, logoFou, logoFiv, logoSix];

export default function Products() {
  const theme = useTheme();
  const sectionBg = theme.palette.mode === 'dark' ? '#1E1E1E' : '#F5F7FA';

  return (
    <Box
      sx={{
        background: sectionBg,
        width: '100%',
        display: 'flex',
        flexDirection: { xs: 'column', lg: 'row' },
        alignItems: 'center',
        justifyContent: 'center',
        gap: { xs: '32px', lg: '60px' },
        py: { xs: 6, md: '64px' },
        px: { xs: 2, sm: 4, md: '80px' },
        mt: { xs: '60px', md: '150px' },
        mb: '50px',
      }}
    >
      {/* Products section image */}
      <Box component="img" src={productImg} alt="product" sx={{ maxWidth: { xs: '260px', md: '400px' } }} />
      {/* Products section subtitle */}
      <Box sx={{ width: { xs: '100%', lg: '661px' }, textAlign: { xs: 'center', lg: 'left' } }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'medium',
            fontSize: '16px',
            color: theme.palette.text.secondary,
            lineHeight: '24px',
            mt: '16px',
          }}
        >
          Maecenas dignissim justo eget nulla rutrum molestie.
          Maecenas lobortis sem dui, vel rutrum risus tincidunt
          ullamcorper. Proin eu enim metus. Vivamus sed libero
          ornare, tristique quam in, gravida enim. Nullam ut
          molestie arcu, at hendrerit elit. Morbi laoreet elit
          at ligula molestie, nec molestie mi blandit. Suspendisse
          cursus tellus sed augue ultrices, quis tristique nulla
          sodales. Suspendisse eget lorem eu turpis vestibulum pretium.
          Suspendisse potenti. Quisque malesuada enim sapien,
          vitae placerat ante feugiat eget. Quisque vulputate
          odio neque, eget efficitur libero condimentum id.
          Curabitur id nibh id sem dignissim finibus ac sit amet magna.
        </Typography>
        {/* Products section Title */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'semibold',
            fontSize: '20px',
            color: '#4CAF4F',
            lineHeight: '28px',
            mt: '16px',
          }}
        >
          Tim Smith
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'regular',
            fontSize: '16px',
            color: theme.palette.text.secondary,
            lineHeight: '24px',
            mb: '16px',
          }}
        >
          British Dragon Boat Racing Association
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: { xs: 'center', lg: 'flex-start' },
            gap: { xs: '16px', md: '32px' },
          }}
        >
          {/* Products section logos */}
          {/* Each logo has a max width of 50px */}
          {logos.map((logo, i) => (
            <Box key={i} component="img" src={logo} alt="logo" sx={{ maxWidth: '50px' }} />
          ))}
          {/* Products section CTA button */}
          <CTAButton
            sx={{
              px: '8px',
              py: '8px',
              backgroundColor: theme.palette.mode === 'dark' ? '#2A2A2A' : '#FFFFFF',
              color: '#4CAF4F',
              fontSize: '11px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            Meet all customers <img src={arrow} alt="arrow" style={{ width: '14px' }} />
          </CTAButton>
        </Box>
      </Box>
    </Box>
  );
}
