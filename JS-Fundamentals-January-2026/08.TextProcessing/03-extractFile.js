function printFileNameAndExtension(path) {
    let parts = path.split('\\');
    let file = parts.pop();

    let lastDotIndex = file.lastIndexOf('.');

    let fileName = file.slice(0, lastDotIndex);
    let extension = file.slice(lastDotIndex + 1);

    console.log(`File name: ${fileName}`);
    console.log(`File extension: ${extension}`);
}
