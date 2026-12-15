function lettersChangeNumbers(text) {
    let sequences = text.split(' ');
    let total = 0;

    for (let sequence of sequences) {
        if (sequence === '') {
            continue;
        }

        let firstLetter = sequence[0];
        let lastLetter = sequence[sequence.length - 1];

        let number = Number(sequence.slice(1, -1));

        let firstPosition =
            firstLetter.toLowerCase().charCodeAt(0) - 96;

        let lastPosition =
            lastLetter.toLowerCase().charCodeAt(0) - 96;

        if (firstLetter === firstLetter.toUpperCase()) {
            number /= firstPosition;
        } else {
            number *= firstPosition;
        }

        if (lastLetter === lastLetter.toUpperCase()) {
            number -= lastPosition;
        } else {
            number += lastPosition;
        }

        total += number;
    }

    console.log(total.toFixed(2));
}
