function printWordsCounts(array) {
    let words = array.shift().split(' ');
    let wordsCounts = new Map();

    for (let word of words) {
        wordsCounts.set(word, 0);
    }

    for (let word of array) {
        if (wordsCounts.has(word)) {
            wordsCounts.set(word, wordsCounts.get(word) + 1);
        }
    }

    let sorted = Array.from(wordsCounts)
        .sort((a, b) => b[1] - a[1]);

    for (let [word, count] of sorted) {
        console.log(`${word} - ${count}`);
    }
}