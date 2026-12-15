function printRevealedWords(words, text) {
    let wordsArray = words.split(', ');
    let textArray = text.split(' ');

    for (let i = 0; i < textArray.length; i++) {
        if (textArray[i].startsWith('*')) {
            for (let word of wordsArray) {
                if (word.length === textArray[i].length) {
                    textArray[i] = word;
                    break;
                }
            }
        }
    }

    console.log(textArray.join(' '));
}
