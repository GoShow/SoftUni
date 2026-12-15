function hardWords(input) {
    let [text, words] = input;

    let result = '';
    let i = 0;

    while (i < text.length) {
        if (text[i] === '_') {
            let length = 0;

            while (text[i] === '_') {
                length++;
                i++;
            }

            for (let word of words) {
                if (word.length === length) {
                    result += word;
                    break;
                }
            }
        } else {
            result += text[i];
            i++;
        }
    }

    console.log(result);
}
