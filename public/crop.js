function addCrop() {
    const crop = {
        name: document.getElementById("crop_name").value,
        soil: document.getElementById("soil_type").value,
        season: document.getElementById("season").value,
        water: document.getElementById("water").value,
        temperature: document.getElementById("temperature").value,
        fertilizer: document.getElementById("fertilizer").value,
        duration: document.getElementById("duration").value
    };

    fetch("/api/crops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(crop)
    })
    .then(res => res.json())
    .then(data => alert(data.message))
    .catch(err => console.error(err));
}

function updateCrop() {
    const name = document.getElementById("crop_name").value;

    fetch(`/api/crops/${name}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name,
            soil: soil_type.value,
            season: season.value,
            water: water.value,
            temperature: temperature.value,
            fertilizer: fertilizer.value,
            duration: duration.value
        })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}

function deleteCrop() {
    const name = document.getElementById("crop_name").value;

    fetch(`/api/crops/${name}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}
