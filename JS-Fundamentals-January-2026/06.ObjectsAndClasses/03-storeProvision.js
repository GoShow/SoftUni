function printStore(stock, ordered) {
    let products = [];

    for (let i = 0; i < stock.length; i += 2) {
        let product = {
            name: stock[i],
            quantity: Number(stock[i + 1])
        };
        products.push(product);
    }

    for (let i = 0; i < ordered.length; i += 2) {
        let name = ordered[i];
        let quantity = Number(ordered[i + 1]);

        let product = products.find(p => p.name === name);

        if (product) {
            product.quantity += quantity;
        } else {
            products.push({ name: name, quantity: quantity });
        }
    }

    for (let product of products) {
        console.log(`${product.name} -> ${product.quantity}`);
    }
}