function printSubstringIfFound(word, text) {
    let words = text.toLowerCase().split(' ');

    for (let currentWord of words) {
        if (currentWord === word.toLowerCase()) {
            console.log(word);

            return;
        }
    }

    console.log(`${word} not found!`);
}
