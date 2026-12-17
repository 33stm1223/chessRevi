let game = sessionStorage.getItem("chessGame") ||
           localStorage.getItem("chessGame");

if (!game) {
    document.getElementById("gameInfo").textContent =
        "No game uploaded yet. Upload a game to start reviewing.";

    document.getElementById("gameMoves").textContent =
        "No moves available.";

} else {
    let data = JSON.parse(game);

    let pgn = typeof data === "string" ? data : data.pgn  data.PGN  "";

    if (pgn) {
        document.getElementById("gameInfo").textContent =
            "Your game has been loaded!";

        let moves = pgn
            .replace(/\[.*\]/g, "")
            .replace(/\{[^}]*\}/g, "")
            .replace(/\d+\.(\.\.)?/g, "")
            .replace(/1-0|0-1|1\/2-1\/2|\*/g, "")
            .trim();

        document.getElementById("gameMoves").textContent = moves;

        document.getElementById("gameStatus").textContent =
            "Review your moves and think about how you can improve!";
    } else {
        document.getElementById("gameInfo").textContent =
            "Game found, but no PGN moves were detected.";
        document.getElementById("gameMoves").textContent =
            "No moves available.";
    }
}