function printCutAndReversedStrings(text) {
    let middle = text.length / 2;

    let firstHalf = text.slice(0, middle);
    let secondHalf = text.slice(middle);

    firstHalf = firstHalf.split('').reverse().join('');
    secondHalf = secondHalf.split('').reverse().join('');

    console.log(firstHalf);
    console.log(secondHalf);
}
