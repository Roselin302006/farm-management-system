const express = require("express");
const fs = require("fs");
const path = require("path");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 3000;

/* =====================
   PROMETHEUS SETUP
===================== */

// collect default Node.js metrics
client.collectDefaultMetrics();

// HTTP request counter
const httpRequestCounter = new client.Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["method", "route", "status"]
});

// HTTP request duration
const httpRequestDuration = new client.Histogram({
  name: "http_request_duration_seconds",
  help: "Duration of HTTP requests in seconds",
  labelNames: ["method", "route", "status"],
  buckets: [0.1, 0.3, 0.5, 1, 2, 5]
});

// Metrics middleware (exclude /metrics itself)
app.use((req, res, next) => {
  if (req.path === "/metrics") return next();

  const end = httpRequestDuration.startTimer();

  res.on("finish", () => {
    const route =
      req.route?.path || req.path || "unknown";

    httpRequestCounter.inc({
      method: req.method,
      route,
      status: res.statusCode
    });

    end({
      method: req.method,
      route,
      status: res.statusCode
    });
  });

  next();
});

/* =====================
   MIDDLEWARES
===================== */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

/* Paths */
const viewsPath = path.join(__dirname, "views");
const cropsFile = path.join(__dirname, "data", "crops.json");

/* Utility functions */
function readCrops() {
  if (!fs.existsSync(cropsFile)) {
    fs.writeFileSync(cropsFile, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(cropsFile));
}

function writeCrops(data) {
  fs.writeFileSync(cropsFile, JSON.stringify(data, null, 2));
}

/* =====================
   PAGE ROUTES
===================== */
app.get("/", (_, res) => res.sendFile(path.join(viewsPath, "index.html")));
app.get("/home", (_, res) => res.sendFile(path.join(viewsPath, "home.html")));
app.get("/crop", (_, res) => res.sendFile(path.join(viewsPath, "crop.html")));
app.get("/weather", (_, res) => res.sendFile(path.join(viewsPath, "weather.html")));
app.get("/irrigation", (_, res) => res.sendFile(path.join(viewsPath, "irrigation.html")));
app.get("/monitoring", (_, res) => res.sendFile(path.join(viewsPath, "monitoring.html")));

/* =====================
   API ROUTES
===================== */
app.get("/api/crops", (_, res) => {
  res.json(readCrops());
});

app.get("/api/crops/:name", (req, res) => {
  const crop = readCrops().find(
    c => c.name.toLowerCase() === req.params.name.toLowerCase()
  );
  if (!crop) return res.status(404).json({ message: "Crop not found" });
  res.json(crop);
});

app.post("/api/crops", (req, res) => {
  const crops = readCrops();
  if (crops.some(c => c.name.toLowerCase() === req.body.name.toLowerCase())) {
    return res.status(400).json({ message: "Crop already exists" });
  }
  crops.push(req.body);
  writeCrops(crops);
  res.json({ message: "Crop added successfully" });
});

app.put("/api/crops/:name", (req, res) => {
  let found = false;
  const updated = readCrops().map(crop => {
    if (crop.name.toLowerCase() === req.params.name.toLowerCase()) {
      found = true;
      return req.body;
    }
    return crop;
  });

  if (!found) return res.status(404).json({ message: "Crop not found" });
  writeCrops(updated);
  res.json({ message: "Crop updated successfully" });
});

app.delete("/api/crops/:name", (req, res) => {
  const crops = readCrops();
  const filtered = crops.filter(
    c => c.name.toLowerCase() !== req.params.name.toLowerCase()
  );
  if (filtered.length === crops.length) {
    return res.status(404).json({ message: "Crop not found" });
  }
  writeCrops(filtered);
  res.json({ message: "Crop deleted successfully" });
});

/* =====================
   HEALTH + METRICS
===================== */
app.get("/health", (_, res) => {
  res.json({ status: "UP" });
});

app.get("/metrics", async (_, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

/* =====================
   SERVER START + SHUTDOWN
===================== */
const server = app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

process.on("SIGTERM", () => {
  console.log("Gracefully shutting down...");
  server.close(() => process.exit(0));
});
