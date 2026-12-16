function printHashtags(text) {
    let words = text.split(' ');

    for (let word of words) {
        if (word[0] === '#' && word.length > 1) {
            let isValid = true;
            let hashtagWord = word.slice(1);

            for (let char of hashtagWord.toLowerCase()) {
                if (char < 'a' || char > 'z') {
                    isValid = false;
                    break;
                }
            }

            if (isValid) {
                console.log(hashtagWord);
            }
        }
    }
}
