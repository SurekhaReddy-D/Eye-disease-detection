import { Container, TextField, Button, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const submit = e => {
    e.preventDefault();
    signup(email);
    navigate("/dashboard");
  };

  return (
    <Container sx={{ mt: 10 }}>
      <Typography variant="h4">Signup</Typography>
      <form onSubmit={submit}>
        <TextField fullWidth label="Email" sx={{ mt: 2 }} onChange={e => setEmail(e.target.value)} />
        <Button fullWidth variant="contained" sx={{ mt: 2 }} type="submit">Signup</Button>
      </form>
    </Container>
  );
}
