function printHashtags(text) {
    let words = text.split(' ');

    for (let word of words) {
        if (word[0] === '#' && word.length > 1) {
            let isValid = true;
            let hashtag = word.slice(1);

            for (let char of hashtag.toLowerCase()) {
                if (char < 'a' || char > 'z') {
                    isValid = false;
                    break;
                }
            }

            if (isValid) {
                console.log(hashtag);
            }
        }
    }
}
