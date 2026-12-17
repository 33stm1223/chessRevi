alert("javascript is connected");
function showPiece(piece) {

    const info = document.getElementById("piece-info");

    const pieces = {

        king: {
            name: "The King",
            position: "White: e1 | Black: e8",
            movement: "Moves one square in any direction: horizontally, vertically, or diagonally.",
            special: "The king cannot move into check. Castling is a special move involving the king and a rook."
        },

        queen: {
            name: "The Queen",
            position: "White: d1 | Black: d8",
            movement: "Moves any number of squares horizontally, vertically, or diagonally.",
            special: "The queen cannot jump over other pieces."
        },

        rook: {
            name: "The Rook",
            position: "White: a1 and h1 | Black: a8 and h8",
            movement: "Moves any number of squares horizontally or vertically.",
            special: "The rook cannot jump over other pieces. It also participates in castling."
        },

        bishop: {
            name: "The Bishop",
            position: "White: c1 and f1 | Black: c8 and f8",
            movement: "Moves any number of squares diagonally.",
            special: "Each bishop stays on the same color squares throughout the game."
        },

        knight: {
            name: "The Knight",
            position: "White: b1 and g1 | Black: b8 and g8",
            movement: "Moves in an L-shape: two squares in one direction and one square sideways.",
            special: "The knight is the only piece that can jump over other pieces."
        },

        pawn: {
            name: "The Pawn",
            position: "White: a2 to h2 | Black: a7 to h7",
            movement: "Moves forward one square. From its starting square, it may move forward two squares if the path is clear.",
            special: "Captures diagonally. It also has special moves called en passant and promotion."
        }

    };

    const selected = pieces[piece];
<div>info.innerHTML = 
    <h2>${selected.name}</h2>
    <p><strong>Starting position:</strong> ${selected.position}</p>
    <p><strong>How it moves:</strong> ${selected.movement}</p>
    <p><strong>Special rules:</strong> ${selected.special}</p></div>

    ;
}