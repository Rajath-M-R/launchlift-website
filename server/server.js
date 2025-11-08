import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import marketRoutes from "./routes/market.js";
import executionRoutes from "./routes/execution.js";

// ES module fix for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Serve static files from the public directory
const publicPath = path.join(process.cwd(), 'public');
const launchliftPath = path.join(publicPath, 'launchlift');
console.log('Serving static files from:', launchliftPath);
app.use(express.static(launchliftPath));

// API Routes
app.use("/api/market", marketRoutes);
app.use("/api/execution", executionRoutes);

// Serve frontend files
app.get(["/", "/market", "/execution"], (req, res) => {
  const filePath = req.path === "/" ? "/index.html" : `${req.path}.html`;
  res.sendFile(path.join(launchliftPath, filePath), (err) => {
    if (err) {
      console.error('Error sending file:', err);
      res.status(404).send("Page not found");
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(`[${new Date().toISOString()}] Error:`, err);
  res.status(500).json({
    error: process.env.NODE_ENV === "production" ? "Internal Server Error" : err.message,
  });
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
  const { address, port } = server.address();
  console.log(`✅ Server running on port ${port}`);
  console.log(`🔗 http://localhost:${port}`);
  console.log(`🌐 Network: http://${address === '::' ? 'localhost' : address}:${port}`);
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use`);
  } else {
    console.error('Server error:', error);
  }
  process.exit(1);
});

export default app;
