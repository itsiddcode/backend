import dotenv from "dotenv";
import dns from "dns";

dotenv.config({
  path: "./.env",
});

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import app from "./app.js";
import ConnectDB from "./db/index.js";

const port = process.env.PORT;
// console.log(process.env.MONGO_URI);
// console.log(process.env.PORT);

ConnectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`🚀 Server running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
