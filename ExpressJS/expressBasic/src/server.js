// Related to Server Start

import "dotenv/config";
import {connectDatabase} from "./database/index.js";
import {app} from "./main.js";

const PORT = process.env.PORT || 3000;

async function startServer(app) {
  try {
    // await connectDatabase()
  } catch (err) {
    console.error("Database connection error:", err);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`API server is listening on ${PORT}`);
  });
}

startServer(app);
