const Jimp = require('jimp');

async function removeBackground() {
  try {
    const image = await Jimp.read('c:/Users/hp/Desktop/Dev/postpilot-ai/public/logo.png');
    
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      // Calculate luminance
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      
      if (lum < 20) {
        // Pure background
        this.bitmap.data[idx + 3] = 0;
      } else if (lum < 50) {
        // Anti-aliasing edge blending
        const alpha = Math.floor(((lum - 20) / 30) * 255);
        this.bitmap.data[idx + 3] = alpha;
      }
    });

    await image.writeAsync('c:/Users/hp/Desktop/Dev/postpilot-ai/public/logo.png');
    console.log('Aggressive background removal finished.');
  } catch (err) {
    console.error('Error:', err);
  }
}

removeBackground();
