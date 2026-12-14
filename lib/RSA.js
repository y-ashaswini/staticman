const fs = require('fs')
const path = require('path')
const config = require(path.join(__dirname, '/../config'))
const NodeRSA = require('node-rsa')
const key = new NodeRSA()

const rawKey = fs.existsSync('/etc/secrets/staticman-key.pem')
  ? fs.readFileSync('/etc/secrets/staticman-key.pem', 'utf8')
  : (config.get('rsaPrivateKey') || '').replace(/\\n/g, '\n')

key.importKey(rawKey.trim(), 'private')

module.exports.encrypt = text => {
  try {
    return key.encrypt(text, 'base64')
  } catch (err) {
    return null
  }
}

module.exports.decrypt = text => {
  try {
    return key.decrypt(text, 'utf8')
  } catch (err) {
    return null
  }
}
