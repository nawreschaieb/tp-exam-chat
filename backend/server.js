import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let messages = [];

app.get("/api/messages", (req, res) => {
  res.json(messages);
});

app.post("/api/messages", (req, res) => {
  const { author, content } = req.body;

  const msg = {
    author,
    content,
    time: new Date().toLocaleTimeString()
  };

  messages.push(msg);
  res.status(201).json(msg);
});

const PORT = 3001;
app.listen(PORT, () => console.log("Backend running on port " + PORT));
