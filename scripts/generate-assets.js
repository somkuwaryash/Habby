const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, '..', 'assets');

// Ensure assets directory exists
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Generate a simple colored square as placeholder
async function generateImage(filename, size, color) {
  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" fill="${color}"/>
      <text x="50%" y="50%" font-family="Arial" font-size="${size / 8}" fill="white" text-anchor="middle" dominant-baseline="middle">
        EXPO
      </text>
    </svg>
  `;
  
  await sharp(Buffer.from(svg))
    .png()
    .toFile(path.join(assetsDir, filename));
  
  console.log(`✓ Generated ${filename}`);
}

async function generateAssets() {
  try {
    // App icon (1024x1024)
    await generateImage('icon.png', 1024, '#007AFF');
    
    // Adaptive icon (1024x1024)
    await generateImage('adaptive-icon.png', 1024, '#007AFF');
    
    // Splash screen (1284x2778 for iPhone 13 Pro Max)
    await generateImage('splash.png', 2048, '#FFFFFF');
    
    // Favicon (48x48)
    await generateImage('favicon.png', 48, '#007AFF');
    
    console.log('\n✅ All assets generated successfully!');
  } catch (error) {
    console.error('Error generating assets:', error);
    process.exit(1);
  }
}

generateAssets();
