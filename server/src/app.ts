import express from "express";
import authRouter from "./routes/auth.routes.js";
import logRequests from "./middlewares/logs.middleware.js";

export const app = express();
app.use(express.json());

// adding request logger middleware
app.use(logRequests);

// testing route
app.get("/", (_req, res) => {
  try {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ success: true, message: "App is running." }));
  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.name,
      });
    }
  }
});

// all other routes
app.use("/auth", authRouter);
