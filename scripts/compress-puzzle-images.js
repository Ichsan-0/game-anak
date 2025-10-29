const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Check if sharp is installed
try {
  require.resolve('sharp');
} catch (e) {
  console.log('Installing sharp for image compression...');
  execSync('npm install --save-dev sharp', { stdio: 'inherit' });
}

const sharp = require('sharp');

const inputDir = path.join(__dirname, '../public/assets/puzzle_planet');
const outputDir = path.join(__dirname, '../public/assets/puzzle_planet');

// Create backup directory
const backupDir = path.join(__dirname, '../public/assets/puzzle_planet_backup');
if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

async function compressImages() {
  try {
    const files = fs.readdirSync(inputDir).filter(file => 
      file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg')
    );

    console.log(`Found ${files.length} images to compress in puzzle_planet folder`);

    for (const file of files) {
      const inputPath = path.join(inputDir, file);
      const backupPath = path.join(backupDir, file);
      const outputPath = inputPath; // Overwrite original
      
      // Get original file size
      const originalStats = fs.statSync(inputPath);
      const originalSize = (originalStats.size / 1024 / 1024).toFixed(2);
      
      // Backup original file
      if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(inputPath, backupPath);
        console.log(`Backed up: ${file}`);
      }

      // Compress image
      await sharp(inputPath)
        .resize(800, 800, { // Resize to max 800x800 for web use
          fit: 'inside',
          withoutEnlargement: true
        })
        .jpeg({ 
          quality: 75, // Good quality but smaller size
          progressive: true 
        })
        .toFile(outputPath.replace('.png', '_compressed.jpg'));

      // Replace original with compressed version
      const compressedPath = outputPath.replace('.png', '_compressed.jpg');
      const newPath = outputPath.replace('.png', '.jpg');
      
      if (fs.existsSync(compressedPath)) {
        fs.renameSync(compressedPath, newPath);
        
        // Delete original PNG if different from new JPG
        if (inputPath !== newPath && fs.existsSync(inputPath)) {
          fs.unlinkSync(inputPath);
        }
        
        const newStats = fs.statSync(newPath);
        const newSize = (newStats.size / 1024 / 1024).toFixed(2);
        const reduction = ((1 - newStats.size / originalStats.size) * 100).toFixed(1);
        
        console.log(`✓ ${file}: ${originalSize}MB → ${newSize}MB (${reduction}% reduction)`);
      }
    }

    console.log('\n✓ All images compressed successfully!');
    console.log(`Original images backed up to: ${backupDir}`);
    
  } catch (error) {
    console.error('Error compressing images:', error);
    process.exit(1);
  }
}

compressImages();
