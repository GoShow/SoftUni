function race(input) {
    const racers = input.shift().split(', ');
    const distances = new Map();

    for (const racer of racers) {
        distances.set(racer, 0);
    }

    for (let i = 0; i < input.length; i++) {
        const line = input[i];

        if (line === 'end of race') {
            break;
        }

        const name = (line.match(/[A-Za-z]/g)).join('');

        if (distances.has(name)) {
            const digits = line.match(/[0-9]/g);
            let distance = 0;

            for (const digit of digits) {
                distance += Number(digit);
            }

            distances.set(name, distances.get(name) + distance);
        }
    }

    racers.sort((a, b) => distances.get(b) - distances.get(a));

    console.log(`1st place: ${racers[0]}`);
    console.log(`2nd place: ${racers[1]}`);
    console.log(`3rd place: ${racers[2]}`);
}
