const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const cropsFile = path.join(__dirname, "data", "crops.json");

/* READ ALL CROPS */
app.get("/api/crops", (req, res) => {
    const crops = JSON.parse(fs.readFileSync(cropsFile));
    res.json(crops);
});

/* ADD CROP */
app.post("/api/crops", (req, res) => {
    const crops = JSON.parse(fs.readFileSync(cropsFile));
    crops.push(req.body);
    fs.writeFileSync(cropsFile, JSON.stringify(crops, null, 2));
    res.json({ message: "Crop added successfully" });
});

/* UPDATE CROP */
app.put("/api/crops/:name", (req, res) => {
    let crops = JSON.parse(fs.readFileSync(cropsFile));
    let found = false;

    crops = crops.map(c => {
        if (c.name === req.params.name) {
            found = true;
            return req.body;
        }
        return c;
    });

    fs.writeFileSync(cropsFile, JSON.stringify(crops, null, 2));

    found
        ? res.json({ message: "Crop updated successfully" })
        : res.status(404).json({ message: "Crop not found" });
});

/* DELETE CROP */
app.delete("/api/crops/:name", (req, res) => {
    let crops = JSON.parse(fs.readFileSync(cropsFile));
    const before = crops.length;

    crops = crops.filter(c => c.name !== req.params.name);
    fs.writeFileSync(cropsFile, JSON.stringify(crops, null, 2));

    before !== crops.length
        ? res.json({ message: "Crop deleted successfully" })
        : res.status(404).json({ message: "Crop not found" });
});

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
