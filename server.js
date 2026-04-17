import dotenv from "dotenv";
dotenv.config(); // ✅ MUST BE FIRST LINE

import app from "./app.js";
import { env } from "./src/config/env.js";
import { testConnection } from "./src/config/db.js";

const startServer = async () => {
  try {
    // check DB first
    await testConnection();

    app.listen(env.PORT, () => {
      console.log(`🚀 Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("❌ Server failed to start:", error.message);
    process.exit(1);
  }
};

startServer();
