function printSplittedWords(text) {
    let words = [];
    let currentWord = '';

    for (let char of text) {
        if (char === char.toUpperCase()) {
            if (currentWord.length > 0) {
                words.push(currentWord);
            }

            currentWord = '';
        }

        currentWord += char;
    }

    words.push(currentWord);

    console.log(words.join(', '));
}
