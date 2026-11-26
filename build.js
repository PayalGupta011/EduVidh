const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('=== EDUVIDH VERCEL BUILD SCRIPT ===');
const clientDir = path.join(__dirname, 'softonexa', 'softonexa');
const srcDist = path.join(clientDir, 'dist');
const destDist = path.join(__dirname, 'dist');

console.log('[1/3] Installing client dependencies in:', clientDir);
execSync('npm install', { cwd: clientDir, stdio: 'inherit' });

console.log('[2/3] Building client production bundle...');
execSync('npm run build', { cwd: clientDir, stdio: 'inherit' });

console.log('[3/3] Copying dist bundle to root output directory...');
if (fs.existsSync(destDist)) {
  fs.rmSync(destDist, { recursive: true, force: true });
}
fs.cpSync(srcDist, destDist, { recursive: true });

console.log('=== VERCEL BUILD COMPLETED SUCCESSFULLY! ===');
