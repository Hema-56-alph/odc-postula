const fs = require('fs');
const { icons, width, height } = require('@iconify-json/logos/icons.json');

const logos = { google: 'google-icon', facebook: 'facebook', microsoft: 'microsoft-icon' };
fs.mkdirSync('public/logos', { recursive: true });

for (const [fichier, nom] of Object.entries(logos)) {
    const i = icons[nom];
    const taille = `${i.width || width || 16} ${i.height || height || 16}`;
    fs.writeFileSync(`public/logos/${fichier}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${taille}">${i.body}</svg>`);
    console.log('Logo créé : ' + fichier);
}