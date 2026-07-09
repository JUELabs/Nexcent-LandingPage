import { Box, Typography, useTheme } from "@mui/material";

import blogOne from "../assets/blog/blog-img-1.png";
import blogTwo from "../assets/blog/blog-img-2.png";
import blogThree from "../assets/blog/blog-img-3.png";
import CTAButton from "../component/CTAButton";

// blog fields for the blog section on the home page
// each field has a photo, text, and button
const blogFields = [
  {
    photo: blogOne,
    text: "Creating Streamlined Safeguarding Processes with OneRen",
    button: "Read More",
  },
  {
    photo: blogTwo,
    text: "What are your safeguarding responsibilities and how can you manage them?",
    button: "Read More",
  },
  {
    photo: blogThree,
    text: "Revamping the Membership Model with Triathlon Australia",
    button: "Read More",
  },
];

export default function Blog() {
  // theme context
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
        py: { xs: 6, md: 8 },
      }}
    >
      {/* Blog section title */}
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
        Caring is the new marketing
      </Typography>
      {/* Blog section description */}
      <Typography
        sx={{
          fontWeight: "regular",
          fontSize: "16px",
          color: theme.palette.text.secondary,
          lineHeight: "24px",
          textAlign: "center",
          mb: "20px",
          width: { xs: "100%", md: "661px" },
          maxWidth: "100%",
        }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet
        justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque
        placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis.
        Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa
        pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
      </Typography>
      {/* Blog section grid */}
      {/* Each blog field has a photo, text, and button */}
      {/* The grid is responsive and changes to 3 columns on larger screens */}
      {/* The button is a CTAButton component */}
      {/* The photo is a background image */}
      {/* The text is a paragraph */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 300px))",
            md: "repeat(3, minmax(0, 300px))",
          },
          justifyContent: "center",
          alignItems: "start",
          rowGap: { xs: "40px", sm: "120px" },
          columnGap: { xs: 0, sm: "30px" },
          width: "100%",
        }}
      >
        {blogFields.map((blog, i) => (
          <Box
            key={i}
            sx={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              width: "100%",
              maxWidth: "300px",
              mb: { xs: "60px", sm: 0 },
              gridColumn: {
                sm: i === 2 ? "1" : "auto",
                md: "auto",
              },
            }}
          >
            <Box component="img" src={blog.photo} alt="blog" sx={{ width: "100%" }} />
            <Box
              sx={{
                backgroundColor: cardBg,
                padding: "16px",
                borderRadius: "8px",
                width: "90%",
                maxHeight: "none",
                textAlign: "center",
                position: "absolute",
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                transform: "translateY(50%)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: "semibold",
                  fontSize: "18px",
                  color: theme.palette.text.secondary,
                  lineHeight: "26px",
                  mb: "8px",
                }}
              >
                {blog.text}
              </Typography>
              <CTAButton>{blog.button}</CTAButton>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
