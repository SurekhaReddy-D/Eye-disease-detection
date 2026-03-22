import { Container, Typography, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <Typography>No results</Typography>;

  return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography>Prediction: {state.prediction}</Typography>
      <Typography>Confidence: {state.confidence}</Typography>
      <Button onClick={() => navigate("/dashboard")}>Back</Button>
    </Container>
  );
}
