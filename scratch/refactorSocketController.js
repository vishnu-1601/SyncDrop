const fs = require('fs');

let content = fs.readFileSync('./app/server/SocketController.js', 'utf8');

content = content.replace(/const StartupInfo = require\('\.\/components\/StartupInfo'\);\r?\n/g, "");
content = content.replace(/StartupInfo\.prototype\.Mimoto = this\.Mimoto;\r?\n/g, "");
content = content.replace(/new StartupInfo\([^)]+\);\r?\n/g, "");

content = content.replace(/const ToggleDirectionStates = require\('\.\/\.\.\/client\/components\/ToggleDirectionButton\/ToggleDirectionStates'\);\r?\n/g, "");
content = content.replace(/socket\.on\(ConnectorEvents\.prototype\.REQUEST_TOGGLE_DIRECTION, this\._onRequestToggleDirection\.bind\(this, socket\)\);\r?\n/g, "");

// Since Pair might not have ToggleDirectionStates, let's just replace it with string 'SWAPPED' or just remove the direction logic. The direction logic isn't used by the app now. 
content = content.replace(/pair\.setDirection\(ToggleDirectionStates\.prototype\.SWAPPED\);/g, "pair.setDirection('SWAPPED');");

fs.writeFileSync('./app/server/SocketController.js', content);
console.log('SocketController.js refactored.');
