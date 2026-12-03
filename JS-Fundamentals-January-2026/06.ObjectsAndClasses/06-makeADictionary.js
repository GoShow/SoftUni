function printDictionary(input) {
    let dictionary = {};

    for (let row of input) {
        let entry = JSON.parse(row);

        for (let [term, definition] of Object.entries(entry)) {
            dictionary[term] = definition;
        }
    }

    let sorted = Object.entries(dictionary)
        .sort((a, b) => a[0].localeCompare(b[0]));

    for (let [term, definition] of sorted) {
        console.log(`Term: ${term} => Definition: ${definition}`);
    }
}