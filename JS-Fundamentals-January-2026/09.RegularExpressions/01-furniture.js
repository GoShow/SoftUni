function furniture(input) {
    const pattern = />>([A-Z][A-Za-z]*)<<([0-9]+(\.[0-9]+)?)!([0-9]+)/;
    let total = 0;

    console.log('Bought furniture:');

    for (const line of input) {
        if (line === 'Purchase') {
            break;
        }

        const match = line.match(pattern);

        if (!match) {
            continue;
        }

        const name = match[1];
        const price = Number(match[2]);
        const quantity = Number(match[4]);

        total += price * quantity;

        console.log(name);
    }

    console.log(`Total money spend: ${total.toFixed(2)}`);
}
