// import express from "express";
// import cors from "cors";
// import pinoHttp from "pino-http";

// import logger from "./utils/logger.js";
// import authRoutes from "./routes/authRoutes.js";
// import errorMiddleware from "./middleware/errorMiddleware.js";
// import "dotenv/config";

// import connectDB from "./config/db.js";

// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//   try {
//     await connectDB();

//     app.listen(PORT, () => {
//       logger.info(`Server running on port ${PORT}`);
//     });
//   } catch (error) {
//     logger.fatal(
//       { error: error.message },
//       "Server startup failed"
//     );

//     process.exit(1);
//   }
// };

// const app = express();

// // HTTP request logging
// app.use(pinoHttp({ logger }));

// // CORS configuration
// app.use(
//   cors({
//     origin: "http://localhost:5173",
//   })
// );

// // Parse incoming JSON requests
// app.use(express.json());

// // Parse URL-encoded requests
// app.use(express.urlencoded({ extended: true }));

// // Test route
// app.get("/", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "NoteSpace API is running!",
//   });
// });

// // Authentication routes
// app.use("/api/auth", authRoutes);

// // Global error handling
// app.use(errorMiddleware);

// startServer();

// export default app;

import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import "dotenv/config";

import logger from "./utils/logger.js";
import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import connectDB from "./config/db.js";

// Initialize Express application
const app = express();

// Server configuration
const PORT = process.env.PORT || 5000;

// Middleware

// HTTP request logging
app.use(pinoHttp({ logger }));

// CORS configuration
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Parse incoming JSON requests
app.use(express.json());

// Parse URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "NoteSpace API is running!",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Global error handling (must be after routes)
app.use(errorMiddleware);

// Start server after successful database connection
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  } catch (error) {
    logger.fatal(
      { error: error.message },
      "Server startup failed"
    );

    process.exit(1);
  }
};

startServer();

export default app;
