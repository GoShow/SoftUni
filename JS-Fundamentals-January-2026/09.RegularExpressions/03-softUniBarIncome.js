function softUniBarIncome(input) {
    const pattern = /%([A-Z][a-z]+)%[^|$%.]*<(\w+)>[^|$%.]*\|([0-9]+)\|[^|$%.]*?([0-9]+(\.[0-9]+)?)\$/;
    let income = 0;

    for (const line of input) {
        if (line === 'end of shift') {
            break;
        }

        const match = line.match(pattern);

        if (!match) {
            continue;
        }

        const customer = match[1];
        const product = match[2];
        const quantity = Number(match[3]);
        const price = Number(match[4]);

        const amount = quantity * price;

        income += amount;

        console.log(`${customer}: ${product} - ${amount.toFixed(2)}`);
    }

    console.log(`Total income: ${income.toFixed(2)}`);
}