const gameFile = document.getElementById("gameFile");
const analyzeBtn = document.getElementById("analyzeBtn");
const status = document.getElementById("status");

analyzeBtn.addEventListener("click", () => {

    const file = gameFile.files[0];

    if (!file) {
        status.textContent = "Please upload a JSON file first.";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        try {
            const gameData = JSON.parse(event.target.result);

            console.log("Game data:", gameData);

            status.textContent = "JSON file uploaded and read successfully!";

        } catch (error) {
            status.textContent = "Invalid JSON file. Please try another file.";
        }

    };

    reader.readAsText(file);

});