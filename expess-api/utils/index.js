var CryptoJS = require("crypto-js");

// const key = CryptoJS.enc.Utf8.parse('Y5MUIOM7BUWI7BQR')
// const iv = CryptoJS.enc.Utf8.parse('')

// const key = CryptoJS.enc.Utf8.parse('1234567890123456')
const iv = CryptoJS.enc.Utf8.parse('')
module.exports = {
    // 解密
    encryptCbc(data, keyStr = 'Y5MUIOM7BUWI7BQR') {

        const key = CryptoJS.enc.Utf8.parse(keyStr)
        var encryptedData = CryptoJS.AES.encrypt(data, key, {
            iv,
            mode: CryptoJS.mode.ECB,
            padding: CryptoJS.pad.Pkcs7
        });
        var encryptedBase64Str = encryptedData.toString();

        // 需要读取encryptedData上的ciphertext.toString()才能拿到跟Java一样的密文

        //   var encryptedStr = encryptedData.ciphertext.toString();
        return encryptedBase64Str;
    },
    // 解密
    decryptCbc(word, keyStr = 'Y5MUIOM7BUWI7BQR') {
        const key = CryptoJS.enc.Utf8.parse(keyStr)
        var decrypt = CryptoJS.AES.decrypt(word, key, {
            iv,
            mode: CryptoJS.mode.ECB,
            padding: CryptoJS.pad.Pkcs7
        });
        //解密后，需要按照Utf8的方式将明文转位字符串
        var decryptedStr = decrypt.toString(CryptoJS.enc.Utf8);
        return decryptedStr;
    }

}