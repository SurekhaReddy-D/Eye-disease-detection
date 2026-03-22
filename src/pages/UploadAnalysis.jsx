import { Container, Typography, Button, CircularProgress } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UploadAnalysis() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const analyze = () => {
    setLoading(true);
    setTimeout(() => {
      navigate("/results", { state: { prediction: "Healthy", confidence: "92%" } });
    }, 2000);
  };

  return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h4">Upload Image</Typography>
      <input type="file" />
      <Button sx={{ mt: 2 }} variant="contained" onClick={analyze}>Analyze</Button>
      {loading && <CircularProgress sx={{ mt: 2 }} />}
    </Container>
  );
}
