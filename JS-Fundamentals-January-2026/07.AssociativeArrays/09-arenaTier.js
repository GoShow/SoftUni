function printArenaTier(input) {
    let gladiators = new Map();

    function totalSkill(techniques) {
        let total = 0;

        for (let skill of techniques.values()) {
            total += skill;
        }

        return total;
    }

    for (let row of input) {
        if (row === 'Ave Cesar') {
            break;
        }

        let parts = row.split(' -> ');

        if (parts.length === 3) {
            let [name, technique, points] = parts;
            let skill = Number(points);

            if (!gladiators.has(name)) {
                gladiators.set(name, new Map());
            }

            let techniques = gladiators.get(name);

            if (!techniques.has(technique) || techniques.get(technique) < skill) {
                techniques.set(technique, skill);
            }

        } else {
            let [first, second] = row.split(' vs ');

            if (!gladiators.has(first) || !gladiators.has(second)) {
                continue;
            }

            let firstTechniques = gladiators.get(first);
            let secondTechniques = gladiators.get(second);

            for (let technique of firstTechniques.keys()) {
                if (secondTechniques.has(technique)) {
                    let firstTotal = totalSkill(firstTechniques);
                    let secondTotal = totalSkill(secondTechniques);

                    if (firstTotal > secondTotal) {
                        gladiators.delete(second);
                    } else if (secondTotal > firstTotal) {
                        gladiators.delete(first);
                    }

                    break;
                }
            }
        }
    }

    let sorted = Array.from(gladiators)
        .sort((a, b) => totalSkill(b[1]) - totalSkill(a[1]) || a[0].localeCompare(b[0]));

    for (let [name, techniques] of sorted) {
        console.log(`${name}: ${totalSkill(techniques)} skill`);

        let sortedTechniques = Array.from(techniques)
            .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

        for (let [technique, skill] of sortedTechniques) {
            console.log(`- ${technique} <!> ${skill}`);
        }
    }
}
