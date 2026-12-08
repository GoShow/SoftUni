function printParkingLot(input) {
    let parkingLot = new Map();

    for (let row of input) {
        let [direction, carNumber] = row.split(', ');

        if (direction === 'IN') {
            parkingLot.set(carNumber, true);
        } else {
            parkingLot.delete(carNumber);
        }
    }

    if (parkingLot.size === 0) {
        console.log('Parking Lot is Empty');
    } else {
        for (let carNumber of Array.from(parkingLot.keys()).sort()) {
            console.log(carNumber);
        }
    }
}