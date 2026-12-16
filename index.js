const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    status: "live",
    message: "Hello from Mini-PaaS running inside gVisor! with traefik reverse proxy",
    timestamp: new Date().toISOString(),
  });
});

app.get("/health", (req, res) => res.send("OK"));

app.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
