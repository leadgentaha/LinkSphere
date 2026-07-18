import sharp from 'sharp';
import path from 'path';

const source = 'public/logo.png';
const outputDir = 'android/app/src/main/res';

// Android icon sizes (launcher icons)
const sizes = {
  'mipmap-mdpi': 48,
  'mipmap-hdpi': 72,
  'mipmap-xhdpi': 96,
  'mipmap-xxhdpi': 144,
  'mipmap-xxxhdpi': 192,
};

async function generateRoundedIcon(inputPath, size, borderRadius) {
  // Resize and ensure RGBA (add alpha channel if missing)
  const resized = await sharp(inputPath)
    .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png()
    .toBuffer();

  // Create a rounded mask SVG
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}">
      <rect width="${size}" height="${size}" rx="${borderRadius}" ry="${borderRadius}" fill="white"/>
    </svg>`
  );

  return sharp(resized)
    .composite([
      {
        input: mask,
        blend: 'dest-in',
      },
    ])
    .png()
    .toBuffer();
}

async function main() {
  const baseSize = 1000;
  const borderRadius = 200; // rounded corners for 1000px base

  for (const [dir, size] of Object.entries(sizes)) {
    const outPath = path.join(outputDir, dir, 'ic_launcher.png');
    const outPathRound = path.join(outputDir, dir, 'ic_launcher_round.png');
    const outPathForeground = path.join(outputDir, dir, 'ic_launcher_foreground.png');
    
    // Calculate proportional border radius for this size
    const propBorderRadius = Math.round((borderRadius / baseSize) * size);
    
    const buf = await generateRoundedIcon(source, size, propBorderRadius);
    await sharp(buf).toFile(outPath);
    await sharp(buf).toFile(outPathRound);
    await sharp(buf).toFile(outPathForeground);
    
    console.log(`Generated ${dir} (${size}x${size}) with rounded corners (radius: ${propBorderRadius})`);
  }
  
  // Generate favicon (32x32 with rounded corners)
  const faviconBorderRadius = Math.round((borderRadius / baseSize) * 32);
  const faviconBuf = await generateRoundedIcon(source, 32, faviconBorderRadius);
  await sharp(faviconBuf).toFile('public/favicon.png');
  console.log('Generated favicon (32x32) with rounded corners');
  
  console.log('Done! All icons generated with professional rounded corners.');
}

main().catch(console.error);
