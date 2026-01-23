const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

/* =====================
   MIDDLEWARES
===================== */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* Static files */
app.use(express.static(path.join(__dirname, "public")));

/* Views path */
const viewsPath = path.join(__dirname, "views");

/* Data file */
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
app.get("/", (req, res) => {
    res.sendFile(path.join(viewsPath, "index.html"));
});

app.get("/home", (req, res) => {
    res.sendFile(path.join(viewsPath, "home.html"));
});

app.get("/crop", (req, res) => {
    res.sendFile(path.join(viewsPath, "crop.html"));
});

app.get("/weather", (req, res) => {
    res.sendFile(path.join(viewsPath, "weather.html"));
});

app.get("/irrigation", (req, res) => {
    res.sendFile(path.join(viewsPath, "irrigation.html"));
});

app.get("/monitoring", (req, res) => {
    res.sendFile(path.join(viewsPath, "monitoring.html"));
});

/* =====================
   API ROUTES
===================== */

/* READ ALL CROPS */
app.get("/api/crops", (req, res) => {
    const crops = readCrops();
    res.json(crops);
});

/* READ SINGLE CROP (SEARCH) */
app.get("/api/crops/:name", (req, res) => {
    const crops = readCrops();
    const name = req.params.name.toLowerCase();

    const crop = crops.find(
        c => c.name.toLowerCase() === name
    );

    if (!crop) {
        return res.status(404).json({ message: "Crop not found" });
    }

    res.json(crop);
});

/* ADD CROP */
app.post("/api/crops", (req, res) => {
    const crops = readCrops();

    const exists = crops.find(
        c => c.name.toLowerCase() === req.body.name.toLowerCase()
    );

    if (exists) {
        return res.status(400).json({ message: "Crop already exists" });
    }

    crops.push(req.body);
    writeCrops(crops);

    res.json({ message: "Crop added successfully" });
});

/* UPDATE CROP */
app.put("/api/crops/:name", (req, res) => {
    let crops = readCrops();
    const name = req.params.name.toLowerCase();
    let found = false;

    crops = crops.map(crop => {
        if (crop.name.toLowerCase() === name) {
            found = true;
            return req.body;
        }
        return crop;
    });

    if (!found) {
        return res.status(404).json({ message: "Crop not found" });
    }

    writeCrops(crops);
    res.json({ message: "Crop updated successfully" });
});

/* DELETE CROP */
app.delete("/api/crops/:name", (req, res) => {
    let crops = readCrops();
    const name = req.params.name.toLowerCase();

    const filtered = crops.filter(
        crop => crop.name.toLowerCase() !== name
    );

    if (filtered.length === crops.length) {
        return res.status(404).json({ message: "Crop not found" });
    }

    writeCrops(filtered);
    res.json({ message: "Crop deleted successfully" });
});

/* =====================
   SERVER START
===================== */
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
