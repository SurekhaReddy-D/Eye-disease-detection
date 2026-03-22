import { Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h3">AI Eye Disease Detection</Typography>
      <Typography sx={{ mt: 2 }}>Upload eye images and get instant insights.</Typography>
      <Button variant="contained" sx={{ mt: 4 }} component={Link} to="/upload">
        Upload Eye Image
      </Button>
    </Container>
  );
}
