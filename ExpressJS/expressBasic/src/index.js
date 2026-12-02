// Hello World In Express
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "API is running",
    version: "1.0.0",
    framework: "Express.js",
  });
});

app.get("/error", (req, res) => {
  // Use res.status() to set the status code, and send only one response
  res.status(500).json({error: "Internal Server Error"});
});

app.get("/items/:id", (req, res) => {
  const item = ""; // example lookup

  if (!item) {
    return res.status(404).json({error: "Not found"});
  }

  return res.json(item);
});

// 404 Catch-All Route (must be placed after all other routes)
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

const PORT = process.env.PORT || 3000;
// const HOST = process.env.HOST || "localhost"; # Default (0.0.0.0 / ::)

app.listen(PORT, () => {
  console.log(`API server is listening on ${PORT}`);
});
