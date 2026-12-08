function printPartyGuests(input) {
    let partyIndex = input.indexOf('PARTY');
    let invited = input.slice(0, partyIndex);
    let arrived = input.slice(partyIndex + 1);

    let vip = [];
    let regular = [];

    for (let guest of invited) {
        if (guest[0] >= '0' && guest[0] <= '9') {
            vip.push(guest);
        } else {
            regular.push(guest);
        }
    }

    for (let guest of arrived) {
        let vipIndex = vip.indexOf(guest);

        if (vipIndex !== -1) {
            vip.splice(vipIndex, 1);
        } else {
            let regularIndex = regular.indexOf(guest);

            if (regularIndex !== -1) {
                regular.splice(regularIndex, 1);
            }
        }
    }

    console.log(vip.length + regular.length);

    for (let guest of vip) {
        console.log(guest);
    }

    for (let guest of regular) {
        console.log(guest);
    }
}
