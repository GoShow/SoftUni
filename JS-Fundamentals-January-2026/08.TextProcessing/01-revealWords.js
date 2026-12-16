function revealWords(words, text) {
    let wordsArray = words.split(', ');
    let textArray = text.split(' ');
    let wordsMap = new Map();

    for (let word of wordsArray) {
        let key = '*'.repeat(word.length);
        wordsMap.set(key, word);
    }

    for (let i = 0; i < textArray.length; i++) {
        if (wordsMap.has(textArray[i])) {
            let currentWord = wordsMap.get(textArray[i])
            textArray[i] = currentWord;
        }
    }

    console.log(textArray.join(' '));
}
