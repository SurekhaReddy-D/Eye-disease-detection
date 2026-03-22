import { Box, TextField, IconButton, Paper, Typography, Button } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useState } from "react";

export default function ChatBox() {
  const [open, setOpen] = useState(true);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const send = () => {
    if (!input) return;
    setMessages([...messages, { from: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages(m => [...m, { from: "ai", text: "How can I help you with eye health?" }]);
    }, 800);
  };

  if (!open) {
    return <Button onClick={() => setOpen(true)} sx={{ position: "fixed", bottom: 20, right: 20 }}>Chat</Button>;
  }

  return (
    <Paper sx={{ position: "fixed", bottom: 20, right: 20, width: 300, p: 2 }}>
      <Button size="small" onClick={() => setOpen(false)}>Minimize</Button>
      <Typography variant="h6">AI Assistant</Typography>
      <Box sx={{ maxHeight: 200, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <Typography key={i} align={m.from === "user" ? "right" : "left"}>
            {m.text}
          </Typography>
        ))}
      </Box>
      <Box sx={{ display: "flex" }}>
        <TextField size="small" value={input} onChange={e => setInput(e.target.value)} />
        <IconButton onClick={send}><SendIcon /></IconButton>
      </Box>
    </Paper>
  );
}
