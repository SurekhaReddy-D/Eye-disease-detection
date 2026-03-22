import { Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography>Logged in as {user.email}</Typography>
      <Button component={Link} to="/upload" sx={{ m: 1 }} variant="contained">Upload</Button>
      <Button component={Link} to="/results" sx={{ m: 1 }} variant="outlined">Results</Button>
      <Button component={Link} to="/consult" sx={{ m: 1 }} variant="outlined">Consult Doctor</Button>
    </Container>
  );
}
