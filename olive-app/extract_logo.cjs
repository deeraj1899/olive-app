const fs = require('fs');
const html = fs.readFileSync('olive.html', 'utf8');
const svg = html.match(/<svg xmlns=\"http:\/\/www\.w3\.org\/2000\/svg\" width=\"235\".*?<\/svg>/)[0];
fs.writeFileSync('logo_svg.txt', svg);
