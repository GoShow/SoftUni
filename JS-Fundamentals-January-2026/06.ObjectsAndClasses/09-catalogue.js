function catalogue(input) {
    let products = [];

    for (let row of input) {
        let [name, price] = row.split(' : ');

        products.push({
            name: name,
            price: Number(price)
        });
    }

    products.sort((a, b) => a.name.localeCompare(
        b.name,
        undefined,
        { sensitivity: 'base' }
    ));

    let currentLetter = '';

    for (let product of products) {
        let firstLetter = product.name[0];

        if (firstLetter !== currentLetter) {
            currentLetter = firstLetter;

            console.log(currentLetter);
        }

        console.log(`  ${product.name}: ${product.price}`);
    }
}