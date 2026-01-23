function addCrop() {
    const crop = {
        name: document.getElementById("crop_name").value.trim().toLowerCase(),
        soil: document.getElementById("soil_type").value,
        season: document.getElementById("season").value,
        water: document.getElementById("water").value,
        temperature: document.getElementById("temperature").value,
        fertilizer: document.getElementById("fertilizer").value,
        duration: document.getElementById("duration").value
    };

    if (!crop.name) {
        alert("Crop name required");
        return;
    }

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
    const name = document.getElementById("crop_name").value.trim().toLowerCase();

    if (!name) {
        alert("Crop name required");
        return;
    }

    const crop = {
        name,
        soil: document.getElementById("soil_type").value,
        season: document.getElementById("season").value,
        water: document.getElementById("water").value,
        temperature: document.getElementById("temperature").value,
        fertilizer: document.getElementById("fertilizer").value,
        duration: document.getElementById("duration").value
    };

    fetch(`/api/crops/${name}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(crop)
    })
    .then(res => res.json())
    .then(data => alert(data.message))
    .catch(err => console.error(err));
}

function deleteCrop() {
    const name = document.getElementById("crop_name").value.trim().toLowerCase();

    if (!name) {
        alert("Crop name required");
        return;
    }

    fetch(`/api/crops/${name}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(data => alert(data.message))
    .catch(err => console.error(err));
}


function searchCrop() {
    const name = document.getElementById("cropName").value.trim().toLowerCase();

    if (!name) {
        alert("Please enter crop name");
        return;
    }

    fetch(`/api/crops/${name}`)
        .then(res => {
            if (!res.ok) throw new Error("Crop not found");
            return res.json();
        })
        .then(crop => {
            document.getElementById("cropResult").innerHTML = `
                <h3>${crop.name.toUpperCase()}</h3>
                <p><b>Soil:</b> ${crop.soil}</p>
                <p><b>Season:</b> ${crop.season}</p>
                <p><b>Water:</b> ${crop.water}</p>
                <p><b>Temperature:</b> ${crop.temperature}</p>
                <p><b>Fertilizer:</b> ${crop.fertilizer}</p>
                <p><b>Duration:</b> ${crop.duration} days</p>
            `;
        })
        .catch(() => {
            document.getElementById("cropResult").innerHTML =
                `<p style="color:red;">Crop not found</p>`;
        });
}
