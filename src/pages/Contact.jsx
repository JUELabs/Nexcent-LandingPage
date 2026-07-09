import { Box, Typography, TextField, Button, useTheme } from "@mui/material";

export default function Contact() {
  const theme = useTheme();
  const cardBg = theme.palette.mode === "dark" ? "#1E1E1E" : "#F5F7FA";

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 2, sm: 4, md: 8 },
        py: { xs: 6, md: 10 },
      }}
    >
      {/* Contact section title */}
      <Typography
        sx={{
          fontWeight: "semibold",
          fontSize: { xs: "28px", md: "36px" },
          color: theme.palette.text.primary,
          lineHeight: { xs: "36px", md: "44px" },
          mb: "8px",
          textAlign: "center",
        }}
      >
        Get in touch
      </Typography>
      {/* Contact section description */}
      <Typography
        sx={{
          fontWeight: "regular",
          fontSize: "16px",
          color: theme.palette.text.secondary,
          lineHeight: "24px",
          textAlign: "center",
          mb: "40px",
          width: { xs: "100%", md: "600px" },
          maxWidth: "100%",
        }}
      >
        Have a question or want to work together? Fill out the form below and
        we'll get back to you as soon as we can.
      </Typography>
      {/* Contact section form */}
      {/* The form has a background color and border radius */}
      {/* The form has a max width of 600px */}
      {/* The form has a gap of 20px between each field */}
      {/* Each field has a label, variant, and full width */}
      {/* The variant is outlined and the label is centered */}
      {/* The message field has a multiline option and a fixed height of 5 rows */}
      {/* The button is a CTAButton component */}
      <Box
        component="form"
        sx={{
          width: "100%",
          maxWidth: "600px",
          backgroundColor: cardBg,
          borderRadius: "12px",
          p: { xs: 3, sm: 5 },
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: "20px",
          }}
        >
          <TextField label="Full name" variant="outlined" fullWidth />
          <TextField label="Email" type="email" variant="outlined" fullWidth />
        </Box>
        <TextField label="Subject" variant="outlined" fullWidth />
        <TextField
          label="Message"
          variant="outlined"
          fullWidth
          multiline
          rows={5}
        />
        <Button
          variant="contained"
          sx={{
            alignSelf: { xs: "stretch", sm: "flex-start" },
            px: "32px",
            py: "14px",
            mt: "10px",
            backgroundColor: "#4CAF4F",
            color: "#FFFFFF",
            fontSize: "16px",
          }}
        >
          Send message
        </Button>
      </Box>
    </Box>
  );
}
