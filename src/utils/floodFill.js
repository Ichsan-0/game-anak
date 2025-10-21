/**
 * Flood Fill Algorithm (Paint Bucket Tool)
 * Fills connected pixels of the same color with a new color
 */

/**
 * Get pixel color at specific coordinates
 */
const getPixelColor = (imageData, x, y) => {
  const index = (y * imageData.width + x) * 4;
  return {
    r: imageData.data[index],
    g: imageData.data[index + 1],
    b: imageData.data[index + 2],
    a: imageData.data[index + 3]
  };
};

/**
 * Set pixel color at specific coordinates
 */
const setPixelColor = (imageData, x, y, color) => {
  const index = (y * imageData.width + x) * 4;
  imageData.data[index] = color.r;
  imageData.data[index + 1] = color.g;
  imageData.data[index + 2] = color.b;
  imageData.data[index + 3] = color.a;
};

/**
 * Check if two colors are similar within tolerance
 */
const isSameColor = (color1, color2, tolerance = 30) => {
  return (
    Math.abs(color1.r - color2.r) <= tolerance &&
    Math.abs(color1.g - color2.g) <= tolerance &&
    Math.abs(color1.b - color2.b) <= tolerance &&
    Math.abs(color1.a - color2.a) <= tolerance
  );
};

/**
 * Convert hex color to RGBA object
 */
const hexToRGBA = (hex, alpha = 255) => {
  // Remove # if present
  hex = hex.replace('#', '');
  
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  return { r, g, b, a: alpha };
};

/**
 * Main Flood Fill Function
 * Uses scanline flood fill algorithm for better performance
 */
export const floodFill = (canvas, startX, startY, fillColorHex, tolerance = 30) => {
  if (!canvas) return false;
  
  const ctx = canvas.getContext('2d');
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  
  // Convert to integer coordinates
  startX = Math.floor(startX);
  startY = Math.floor(startY);
  
  // Check bounds
  if (startX < 0 || startX >= canvas.width || startY < 0 || startY >= canvas.height) {
    return false;
  }
  
  // Get target color (color to replace)
  const targetColor = getPixelColor(imageData, startX, startY);
  
  // Convert fill color from hex to RGBA
  const fillColor = hexToRGBA(fillColorHex);
  
  // Don't fill if target and fill colors are the same
  if (isSameColor(targetColor, fillColor, 5)) {
    return false;
  }
  
  // Stack for flood fill
  const stack = [[startX, startY]];
  const visited = new Set();
  
  // Process pixels
  while (stack.length > 0) {
    const [x, y] = stack.pop();
    const key = `${x},${y}`;
    
    // Skip if already visited
    if (visited.has(key)) continue;
    
    // Check bounds
    if (x < 0 || x >= canvas.width || y < 0 || y >= canvas.height) continue;
    
    // Get current pixel color
    const currentColor = getPixelColor(imageData, x, y);
    
    // Check if pixel matches target color
    if (!isSameColor(currentColor, targetColor, tolerance)) continue;
    
    // Fill pixel
    setPixelColor(imageData, x, y, fillColor);
    visited.add(key);
    
    // Add neighbors to stack (4-way connectivity)
    stack.push([x + 1, y]);
    stack.push([x - 1, y]);
    stack.push([x, y + 1]);
    stack.push([x, y - 1]);
    
    // Limit iterations to prevent hanging (safety measure)
    if (visited.size > canvas.width * canvas.height) {
      console.warn('Flood fill exceeded maximum iterations');
      break;
    }
  }
  
  // Put modified image data back to canvas
  ctx.putImageData(imageData, 0, 0);
  
  return true;
};

/**
 * Optimized flood fill for large areas
 * Uses scanline algorithm
 */
export const floodFillOptimized = (canvas, startX, startY, fillColorHex, tolerance = 30) => {
  if (!canvas) return false;
  
  const ctx = canvas.getContext('2d');
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const width = imageData.width;
  const height = imageData.height;
  
  startX = Math.floor(startX);
  startY = Math.floor(startY);
  
  if (startX < 0 || startX >= width || startY < 0 || startY >= height) {
    return false;
  }
  
  const targetColor = getPixelColor(imageData, startX, startY);
  const fillColor = hexToRGBA(fillColorHex);
  
  if (isSameColor(targetColor, fillColor, 5)) {
    return false;
  }
  
  const pixelStack = [[startX, startY]];
  const pixels = imageData.data;
  
  while (pixelStack.length > 0) {
    const [x, y] = pixelStack.pop();
    
    if (x < 0 || x >= width || y < 0 || y >= height) continue;
    
    const currentColor = getPixelColor(imageData, x, y);
    
    if (!isSameColor(currentColor, targetColor, tolerance)) continue;
    
    // Scanline fill
    let x1 = x;
    
    // Fill left
    while (x1 >= 0) {
      const color = getPixelColor(imageData, x1, y);
      if (!isSameColor(color, targetColor, tolerance)) break;
      setPixelColor(imageData, x1, y, fillColor);
      x1--;
    }
    x1++;
    
    // Fill right
    let x2 = x + 1;
    while (x2 < width) {
      const color = getPixelColor(imageData, x2, y);
      if (!isSameColor(color, targetColor, tolerance)) break;
      setPixelColor(imageData, x2, y, fillColor);
      x2++;
    }
    x2--;
    
    // Add scanlines above and below
    for (let i = x1; i <= x2; i++) {
      if (y > 0) {
        const colorAbove = getPixelColor(imageData, i, y - 1);
        if (isSameColor(colorAbove, targetColor, tolerance)) {
          pixelStack.push([i, y - 1]);
        }
      }
      if (y < height - 1) {
        const colorBelow = getPixelColor(imageData, i, y + 1);
        if (isSameColor(colorBelow, targetColor, tolerance)) {
          pixelStack.push([i, y + 1]);
        }
      }
    }
  }
  
  ctx.putImageData(imageData, 0, 0);
  return true;
};

export default floodFill;
