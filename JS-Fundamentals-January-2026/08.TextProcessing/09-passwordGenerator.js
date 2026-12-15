function passwordGenerator(input) {
    let [first, second, third] = input;

    let password = (first + second).toLowerCase();
    let vowels = 'aeiou';

    let result = '';
    let index = 0;

    for (let char of password) {
        if (vowels.indexOf(char) !== -1) {
            result += third[index].toUpperCase();

            index++;

            if (index === third.length) {
                index = 0;
            }
        } else {
            result += char;
        }
    }

    result = result.split('').reverse().join('');

    console.log(`Your generated password is ${result}`);
}
