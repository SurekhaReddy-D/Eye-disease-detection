import { Container, TextField, Button, Typography } from "@mui/material";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const submit = e => {
    e.preventDefault();
    login(email);
    navigate("/dashboard");
  };

  return (
    <Container sx={{ mt: 10 }}>
      <Typography variant="h4">Login</Typography>
      <form onSubmit={submit}>
        <TextField fullWidth label="Email" sx={{ mt: 2 }} onChange={e => setEmail(e.target.value)} />
        <Button fullWidth variant="contained" sx={{ mt: 2 }} type="submit">Login</Button>
      </form>
      <Button component={Link} to="/signup">Create account</Button>
    </Container>
  );
}
