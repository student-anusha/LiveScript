const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());   //chang kiya hai yaha par, taki hum req.body se data le sakein


const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

const roomCode = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join-room", (roomId, username) => {
    socket.join(roomId);

    if (roomCode[roomId]) {
      socket.emit("code-update", roomCode[roomId]);
    }

    socket.to(roomId).emit("user-joined", username);
  });

  socket.on("code-change", ({ roomId, code }) => {
    roomCode[roomId] = code;
    socket.to(roomId).emit("code-update", code);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});

const axios = require("axios");

app.post("/run", async (req, res) => {
  try {
    const { code, language_id } = req.body;

    // submit code
    const submission = await axios.post(
      "https://ce.judge0.com/submissions?base64_encoded=false",
      {
        source_code: code,
        language_id: language_id
      }
    );

    const token = submission.data.token;

    let result;

    for (let i = 0; i < 6; i++) {
      await new Promise(r => setTimeout(r, 1000));

      result = await axios.get(
        `https://ce.judge0.com/submissions/${token}?base64_encoded=false`
      );

      if (result.data.status.id > 2) break;
    }

    res.json({
      output:
        result.data.stdout ||
        result.data.stderr ||
        result.data.compile_output ||
        "No Output"
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).json({ output: "Execution Error" });
  }
});
