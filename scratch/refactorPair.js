const fs = require('fs');

let content = fs.readFileSync('./app/server/components/Pair.js', 'utf8');

content = content.replace(/const ToggleDirectionStates = require\('\.\/\.\.\/\.\.\/client\/components\/ToggleDirectionButton\/ToggleDirectionStates'\);\r?\n/g, "");
content = content.replace(/ToggleDirectionStates\.prototype\.DEFAULT/g, "'DEFAULT'");
content = content.replace(/ToggleDirectionStates\.prototype\.SWAPPED/g, "'SWAPPED'");

fs.writeFileSync('./app/server/components/Pair.js', content);
console.log('Pair.js refactored.');
