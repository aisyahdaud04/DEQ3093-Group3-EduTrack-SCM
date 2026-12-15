const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const dir = path.join(__dirname, '..', 'config');

const app = JSON.parse(fs.readFileSync(path.join(dir, 'app.json'), 'utf8'));
const meta = yaml.load(fs.readFileSync(path.join(dir, 'app.yaml'), 'utf8'));

app.port = process.env.PORT || app.port;
app.sessionSecret = process.env[app.sessionSecretName] || app.sessionSecretDefault;

module.exports = { app, meta };
