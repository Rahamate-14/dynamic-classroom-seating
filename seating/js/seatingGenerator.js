// js/seatingGenerator.js

export function generateSeating(students) {

    const shuffled = seededShuffle([...students]);

    const benches = [];

    for (let i = 0; i < shuffled.length; i += 3) {

        benches.push({

    bench: (i / 3) + 1,

    students: [
        shuffled[i],
        shuffled[i + 1],
        shuffled[i + 2]
    ]

});

    }

    return benches;
}

// ---------------------------
// Seeded Shuffle
// ---------------------------

function seededShuffle(array) {

    // Same seating for everyone on the same day
    const today = new Date();

    const start = new Date(today.getFullYear(), 0, 0);

    const diff = today - start;

    let seed = Math.floor(diff / (1000 * 60 * 60 * 24));

    for (let i = array.length - 1; i > 0; i--) {

        seed = (seed * 9301 + 49297) % 233280;

        const j = seed % (i + 1);

        [array[i], array[j]] = [array[j], array[i]];

    }

    return array;
}