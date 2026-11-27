const http = require("http");

const app = require("./app");

const { Server } = require("socket.io");

const socketHandler =
    require("./sockets/socket");

const PORT =
    process.env.PORT || 5000;

const server =
    http.createServer(app);

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://chate-nest.vercel.app",
  process.env.FRONTEND_URL
].filter(Boolean);

const isOriginAllowed = (origin) => {
  if (!origin) return true;
  try {
    const url = new URL(origin);
    return allowedOrigins.includes(origin) || /\.vercel\.app$/.test(url.hostname);
  } catch (e) {
    return false;
  }
};

const io = new Server(server, {
  cors: {
    origin: (origin, callback) => {
      if (isOriginAllowed(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }
});

socketHandler(io);

server.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});