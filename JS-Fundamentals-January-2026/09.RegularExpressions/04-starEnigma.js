function starEnigma(input) {
    const count = Number(input[0]);
    const pattern = /@([A-Za-z]+)[^@!:>-]*:\d+[^@!:>-]*!([AD])![^@!:>-]*->\d+/;

    const attacked = [];
    const destroyed = [];

    for (let i = 1; i <= count; i++) {
        const message = input[i];

        const shift = message.replace(/[^star]/gi, '').length;

        let decoded = '';

        for (let j = 0; j < message.length; j++) {
            const code = message.charCodeAt(j) - shift;

            decoded += String.fromCharCode(code);
        }

        const match = decoded.match(pattern);

        if (!match) {
            continue;
        }

        const planet = match[1];
        const type = match[2];

        if (type === 'A') {
            attacked.push(planet);
        } else {
            destroyed.push(planet);
        }
    }

    attacked.sort((a, b) => a.localeCompare(b));
    destroyed.sort((a, b) => a.localeCompare(b));

    console.log('Attacked planets: ' + attacked.length);

    for (const planet of attacked) {
        console.log('-> ' + planet);
    }

    console.log('Destroyed planets: ' + destroyed.length);

    for (const planet of destroyed) {
        console.log('-> ' + planet);
    }
}
