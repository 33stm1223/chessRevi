function uploadPGN() {
    const fileInput = document.getElementById("pgnFile");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a PGN file first!");
        return;
    }

    if (!file.name.toLowerCase().endsWith(".pgn")) {
        alert("Please upload a PGN file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        const pgn = event.target.result;

        localStorage.setItem("uploadedPGN", pgn);

        window.location.href = "review.html";
    };

    reader.readAsText(file);
}