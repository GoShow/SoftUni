function extractEmails(input) {
    const words = input.match(/[a-z0-9@._-]+/gi);

    const userPattern = /^[a-z0-9]+([._-][a-z0-9]+)*$/i;
    const hostPattern = /^[a-z]+(-[a-z]+)*$/i;

    for (const word of words) {
        const email = word.replace(/\.$/, '');
        const parts = email.split('@');

        if (parts.length !== 2 || !userPattern.test(parts[0])) {
            continue;
        }

        const hosts = parts[1].split('.');

        if (hosts.length < 2) {
            continue;
        }

        let valid = true;

        for (const host of hosts) {
            if (!hostPattern.test(host)) {
                valid = false;
                break;
            }
        }

        if (valid) {
            console.log(email);
        }
    }
}
