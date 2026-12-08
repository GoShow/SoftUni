function printOddOccurrences(input) {
    let words = input.toLowerCase().split(' ')
    let occurrences = new Map();

    for (let word of words) {
        if (!occurrences.has(word)) {
            occurrences.set(word, 1)
        }
        else {
            let count = occurrences.get(word);
            occurrences.set(word, count + 1);
        }
    }

    let result = [];

    for (let [word, count] of occurrences) {
        if (count % 2 !== 0) {
            result.push(word);
        }
    }

    console.log(result.join(' '));
}