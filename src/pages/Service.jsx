import { Box, Typography, useTheme } from '@mui/material'

import logoOne from '/src/assets/service/Logo-1.png';
import logoTwo from '/src/assets/service/Logo-2.png';
import logoThr from '/src/assets/service/Logo-3.png';
import logoFou from '/src/assets/service/Logo-4.png';
import logoFiv from '/src/assets/service/Logo-5.png';
import logoSix from '/src/assets/service/Logo-6.png';
import logoSev from '/src/assets/service/Logo-7.png';
import iconMember from '/src/assets/service/member.png';
import iconNational from '/src/assets/service/national.png';
import iconClubs from '/src/assets/service/clubs.png';

// logos are images that represent the logos of the companies
const logos = [
  { icon: logoOne, text: '#263238' },
  { icon: logoTwo, text: '#3B4158' },
  { icon: logoThr, text: '#263238' },
  { icon: logoFou, text: '#3A3B7B' },
  { icon: logoFiv, text: '#212326' },
  { icon: logoSix, text: '#394149' },
  { icon: logoSev, text: '#263238' },
]

// community is an array of objects that represent the services offered by the company
const community = [
  { icon: iconMember, text: 'Membership Organistions', subText: "Our membership management software provides full automation of membership renewals and payments" },
  { icon: iconNational, text: 'National Organizations', subText: "Our national organization management software provides full automation of membership renewals and payments" },
  { icon: iconClubs, text: 'Clubs And Groups', subText: "Our club management software provides full automation of membership renewals and payments" },
]

export default function Service() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '60px',
        px: { xs: 2, sm: 4, md: 8 },
        py: { xs: 6, md: 10 },
      }}
    >
      {/* Service section */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        {/* Service section title */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'semibold',
            fontSize: { xs: '28px', md: '36px' },
            color: theme.palette.text.primary,
            lineHeight: { xs: '36px', md: '44px' },
            textAlign: 'center',
          }}
        >
          Our Clients
        </Typography>
        {/* Service section description */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'regular',
            fontSize: '16px',
            color: theme.palette.text.secondary,
            lineHeight: '24px',
            textAlign: 'center',
            maxWidth: '600px',
          }}
        >
          We have worked with many clients in the past,
          and we are always looking for new opportunities to grow our business.
        </Typography>
        {/* Service section logos */}
        {/* Each logo has a max width of 80px */}
        {/* The logos are displayed in a row on larger screens */}
        {/* The logos are displayed in a column on smaller screens */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: '24px', sm: '40px', md: '80px' },
            pt: '40px',
            width: '100%',
          }}
        >
          {logos.map((logo, i) => (
            <img key={i} src={logo.icon} alt="logo" style={{ maxWidth: '80px' }} />
          ))}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', gap: '10px' }}>
        {/* Service section title */}
        <Typography
          variant="h6"
          sx={{
            width: { xs: '100%', md: '542px' },
            fontWeight: 'semibold',
            fontSize: { xs: '28px', md: '36px' },
            color: theme.palette.text.primary,
            lineHeight: { xs: '36px', md: '44px' },
          }}
        >
          Manage your entire community in a single system
        </Typography>
        {/* Service section description */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 'regular',
            fontSize: '16px',
            color: theme.palette.text.secondary,
            lineHeight: '24px',
          }}
        >
          Who is My-App suitable for?
        </Typography>
        {/* Service section grid */}
        {/* The grid is responsive and changes to 2 columns on larger screens */}
        {/* Each service field has an icon, text, and subText */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'stretch',
            justifyContent: 'center',
            gap: { xs: '24px', md: '40px' },
          }}
        >
          {community.map((service) => (
            <Box
              key={service.text}
              sx={{
                width: { xs: '100%', sm: '299px' },
                maxWidth: '299px',
                textAlign: 'center',
                px: '32px',
                py: '24px',
              }}
            >
              <img
                src={service.icon}
                alt="icon"
                style={{ width: '65px', height: '56px', margin: '0 auto' }}
              />
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 'bold',
                  fontSize: '28px',
                  color: theme.palette.text.primary,
                  lineHeight: '36px',
                  width: '231px',
                  m: 'auto',
                  pb: '8px',
                }}
              >
                {service.text}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 'regular',
                  fontSize: '14px',
                  color: theme.palette.text.secondary,
                  lineHeight: '20px',
                }}
              >
                {service.subText}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
