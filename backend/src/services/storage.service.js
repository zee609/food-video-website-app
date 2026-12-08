const ImageKit = require('@imagekit/nodejs');
const { toFile } = require('@imagekit/nodejs');
const fs = require('fs');

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEYS,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEYS,
    urlEndpoint: process.env.IMAGEKIT_URL,
});

async function uploadfile(file, fileName) {
    let uploadableFile = file;

    if (Buffer.isBuffer(file)) {
        uploadableFile = await toFile(file, fileName);
    } else if (typeof file === 'string' && fs.existsSync(file)) {
        uploadableFile = fs.createReadStream(file);
    }

    const result = await imagekit.files.upload({
        file: uploadableFile,
        fileName,
    });

    return result;
}

module.exports = { uploadfile };