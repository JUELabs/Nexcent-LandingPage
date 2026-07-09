import { Box, Typography, useTheme } from "@mui/material";

import membersIcon from "../assets/features/icon-members.png";
import clubsIcon from "../assets/features/icon-clubs.png";
import eventsIcon from "../assets/features/icon-event.png";
import paymentsIcon from "../assets/features/icon-payments.png";
import unlock from "../assets/features/unlock.png";
import pana from "../assets/features/pana.png";
import CTAButton from "../component/CTAButton";
// features fields for the features section on the home page
// each field has an icon, number, and text (e.g. members, clubs, event bookings, etc.)
const featuresFields = [
  { icon: membersIcon, number: "2,245,341", text: "Members" },
  { icon: clubsIcon, number: "46,328", text: "Clubs" },
  { icon: eventsIcon, number: "828,867", text: "Event Bookings" },
  { icon: paymentsIcon, number: "1,926,436", text: "Payments" },
];

export default function Features() {
  const theme = useTheme();
  const cardBg = theme.palette.mode === "dark" ? "#1E1E1E" : "#F5F7FA";

  return (

    <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "60px",
        mb: "100px",
      }}
    >
      {/* Features section title */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: "24px", md: "40px" },
          px: { xs: 2, sm: 4, md: "80px" },
          textAlign: { xs: "center", md: "left" },
        }}
      >
        {/* Features section image */}
        <Box
          component="img"
          src={unlock}
          alt="unlock"
          sx={{ width: { xs: "220px", sm: "300px", md: "442px" }, height: "auto" }}
        />
        {/* Features section Title */}
        <Box sx={{ width: { xs: "100%", md: "661px" } }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "semibold",
              fontSize: { xs: "24px", md: "36px" },
              color: theme.palette.text.primary,
              lineHeight: { xs: "32px", md: "44px" },
              mt: "16px",
            }}
          >
            The unseen of spending three years at Pixelgrade
          </Typography>
          {/* Features section description */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: "regular",
              fontSize: "14px",
              color: theme.palette.text.secondary,
              lineHeight: "20px",
              my: "14px",
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
            amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
            Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
            tristique iaculis. Nullam pulvinar sit amet risus pretium auctor.
            Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec
            elementum pulvinar odio.
          </Typography>
          {/* Features section CTA button */}
          <CTAButton>Learn More</CTAButton>
        </Box>
      </Box>
      {/* Features section 2 */}
      <Box
        sx={{
          background: cardBg,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: { xs: "column", lg: "row" },
          gap: { xs: "32px", lg: "40px" },
          px: { xs: 2, sm: 4, md: "80px" },
          py: { xs: 4, md: "64px" },
        }}
      >
        {/* Features section 2 title */}
        <Box sx={{ width: { xs: "100%", lg: "800px" }, textAlign: { xs: "center", lg: "left" } }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "semibold",
              fontSize: { xs: "24px", md: "36px" },
              color: theme.palette.text.primary,
              lineHeight: { xs: "32px", md: "44px" },
              mb: "8px",
            }}
          >
            Helping a local{" "}
            <Box component="span" sx={{ color: "#4CAF4F" }}>
              business reinvent itself
            </Box>
          </Typography>
          {/* Features section 2 description */}
          <Typography
            variant="body1"
            sx={{
              fontWeight: "regular",
              fontSize: "16px",
              color: theme.palette.text.primary,
              lineHeight: "24px",
              mt: "8px",
            }}
          >
            We reached here with our hard work and dedication
          </Typography>
        </Box>
        {/* Features section 2 grid */}
        {/* The grid is responsive and changes to 2 columns on larger screens */}
        {/* Each feature field has an icon, number, and text */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
            gap: "20px",
          }}
        >
          {/* Each feature field */}
          {/* The field has an icon, number, and text */}
          {/* The icon is a background image */}
          {/* The number is a paragraph */}
          {/* The text is a paragraph */}
          {featuresFields.map((feature) => (
            <Box
              key={feature.text}
              sx={{ display: "flex", flexDirection: "row", gap: "16px" }}
            >
              <Box component="img" src={feature.icon} alt="icon" sx={{ width: "40px", height: "40px" }} />
              <Box>
                <Typography variant="h6" sx={{ color: theme.palette.text.primary }}>
                  {feature.number}
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  {feature.text}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      {/* Features section 3 */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: "24px", md: "40px" },
          px: { xs: 2, sm: 4, md: "80px" },
          textAlign: { xs: "center", md: "left" },
        }}
      >
        {/* Features section 3 image */}
        <Box component="img" src={pana} alt="pana" sx={{ width: { xs: "220px", sm: "300px", md: "auto" } }} />
        {/* Features section 3 title */}
        <Box sx={{ width: { xs: "100%", md: "661px" } }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "semibold",
              fontSize: { xs: "24px", md: "36px" },
              color: theme.palette.text.primary,
              lineHeight: { xs: "32px", md: "44px" },
              mt: "16px",
            }}
          >
            How to design your site footer like we did
          </Typography>
          {/* Features section 3 description */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: "regular",
              fontSize: "14px",
              color: theme.palette.text.secondary,
              lineHeight: "20px",
              my: "14px",
            }}
          >
            Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
            augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque
            elit erat a magna. Donec quis erat at libero ultrices mollis. In hac
            habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi
            facilisis finibus. In euismod augue vitae nisi ultricies, non
            aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus
            efficitur quis massa. Praesent felis est, finibus et nisi ac,
            hendrerit venenatis libero. Donec consectetur faucibus ipsum id
            gravida.
          </Typography>
          {/* Features section 3 CTA button */}
          <CTAButton>Learn More</CTAButton>
        </Box>
      </Box>
    </Box>
  );
}
