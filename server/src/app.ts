import express from "express";

export const app = express();
app.use(express.json());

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
