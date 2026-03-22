import { Container, TextField, Button, Typography } from "@mui/material";

export default function DoctorConsultation() {
  return (
    <Container sx={{ mt: 10 }}>
      <Typography variant="h4">Consult Doctor</Typography>
      <TextField fullWidth label="Preferred Date" sx={{ mt: 2 }} />
      <TextField fullWidth label="Symptoms" multiline rows={3} sx={{ mt: 2 }} />
      <Button variant="contained" sx={{ mt: 3 }}>Submit</Button>
    </Container>
  );
}
