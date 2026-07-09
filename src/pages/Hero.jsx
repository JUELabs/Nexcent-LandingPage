import { Box, Typography, Button, useTheme } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import heroImage from "../assets/hero.png";


export default function Hero() {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  // Scrolls to a section by id. If we're not on the home page, navigate there
  // first, then scroll once the page has rendered.
  const scrollToSection = (id) => {
    const doScroll = () => {
      const el = document.getElementById(id);
      if (!el) return;
      const navbarHeight = 64;
      const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top, behavior: "smooth" });
    };

    if (!isHome) {
      navigate("/");
      setTimeout(doScroll, 100);
      return;
    }
    doScroll();
  };

  return (
    // Hero background: matches Navbar background until the user scrolls past it,
    // then becomes white/dark like the rest of the page.
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        backgroundColor: theme.palette.mode === "dark" ? "#1E1E1E" : "#F5F7FA",
        px: { xs: 2, sm: 4, md: 8 },
        pt: { xs: 10, md: 0 },
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: 4, md: "104px" },
          textAlign: { xs: "center", md: "left" },
        }}
      >
        {/* Hero text */}
        <Box>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "36px", sm: "48px", md: "64px" },
              fontWeight: "700",
              lineHeight: { xs: "44px", sm: "58px", md: "76px" },
              color: theme.palette.text.primary,
            }}
          >
            Lesson and insights <br />
            <Box component="span" sx={{ color: "#4CAF4F" }}>
              from 8 years
            </Box>
          </Typography>
          <Typography
            variant="body2"
            sx={{
              my: "16px",
              color: theme.palette.text.secondary,
              fontSize: "16px",
            }}
          >
            Where to grow your business as a photographer: site or social media?
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: "center",
              justifyContent: { xs: "center", md: "flex-start" },
              gap: "16px",
              mt: "10px",
            }}
          >
            <Button
              variant="contained"
              onClick={() => scrollToSection("service")}
              sx={{
                px: "32px",
                py: "14px",
                backgroundColor: "#4CAF4F",
                color: "#FFFFFF",
                fontSize: "16px",
              }}
            >
              Read more
            </Button>

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#4CAF4F",
                color: "#FFFFFF",
                fontSize: "16px",
                px: "32px",
                py: "14px",
              }}
              onClick={() => scrollToSection("contact")}
            >
              Contact us
            </Button>
          </Box>
        </Box>
        {/* Hero image */}
        <Box
          sx={{
            width: { xs: "260px", sm: "320px", md: "391px" },
            height: { xs: "270px", sm: "340px", md: "407px" },
            maxWidth: "100%",
          }}
        >
          <img
            src={heroImage}
            alt="hero"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Box>
      </Box>
    </Box>
  );
}