const fs = require('fs');

let content = fs.readFileSync('./app/client/components/Client.js', 'utf8');

// Replace AlertMessage
content = content.replace(/this\._alertMessage\.show\('([^']+)'[^)]*\);/g, "alert('$1');");
content = content.replace(/if \(this\._alertMessage\) this\._alertMessage\.show\('([^']+)'[^)]*\);/g, "alert('$1');");
content = content.replace(/this\._alertMessage\.hide\(\);/g, "");

// Remove ManualConnect Handshake/Input
content = content.replace(/this\._manualConnectInput\.enable\([^)]+\);/g, "");
content = content.replace(/this\._manualConnectInput\.hide\(\);/g, "");
content = content.replace(/if \(this\._manualConnectInput\) this\._manualConnectInput\.hide\(\);/g, "");
content = content.replace(/this\._manualConnectHandshake = new ManualConnectHandshake\(\);/g, "");
content = content.replace(/this\._manualConnectHandshake\.show\([^)]+\);/g, "");
content = content.replace(/this\._manualConnectHandshake\.addEventListener\([^)]+\);/g, "");
content = content.replace(/this\._manualConnectHandshake\.enableButton\(\);/g, "");
content = content.replace(/if \(this\._manualConnectHandshake\) this\._manualConnectHandshake\.hide\(\);/g, "");
content = content.replace(/if \(this\._manualConnectHandshake\)\s*\{\s*this\._manualConnectHandshake\.hide\(\);\s*delete this\._manualConnectHandshake;\s*\}/g, "");

// Remove ToggleDirectionButton
content = content.replace(/if \(this\._toggleDirectionButton\) this\._toggleDirectionButton\.hide\(\);/g, "");
content = content.replace(/this\._toggleDirectionButton\.show\(\);/g, "");
content = content.replace(/this\._toggleDirectionButton\.hide\(\);/g, "");
content = content.replace(/this\._toggleDirectionButton\.disable\(\);/g, "");
content = content.replace(/this\._toggleDirectionButton\.enable\(\);/g, "");

fs.writeFileSync('./app/client/components/Client.js', content);
console.log('Client.js refactored.');
