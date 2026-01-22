let dotNetHelper;
const pressedKeys = new Set();

window.initializeCanvas = (canvasRef, width, height) => {
    const canvas = canvasRef;
    const ctx = canvas.getContext('2d');
    canvas.width = width;
    canvas.height = height;
};

window.setupKeyboardListeners = (dotNetRef) => {
    dotNetHelper = dotNetRef;
    
    // Track keydown events
    document.addEventListener('keydown', (e) => {
        const key = e.key.toUpperCase();
        pressedKeys.add(key);
        
        // Also immediately notify for responsiveness
        if (dotNetHelper) {
            dotNetHelper.invokeMethodAsync('HandleKeyPress', e.key);
        }
    });
    
    // Track keyup events
    document.addEventListener('keyup', (e) => {
        const key = e.key.toUpperCase();
        pressedKeys.delete(key);
    });
    
    // Handle focus loss - clear pressed keys
    window.addEventListener('blur', () => {
        pressedKeys.clear();
    });
};

// Get all currently pressed direction keys (returns array of keys in priority order)
window.getCurrentPressedDirections = () => {
    const directions = [];
    // Check in priority order: Up, Down, Left, Right
    if (pressedKeys.has('ARROWUP') || pressedKeys.has('W')) directions.push('ArrowUp');
    if (pressedKeys.has('ARROWDOWN') || pressedKeys.has('S')) directions.push('ArrowDown');
    if (pressedKeys.has('ARROWLEFT') || pressedKeys.has('A')) directions.push('ArrowLeft');
    if (pressedKeys.has('ARROWRIGHT') || pressedKeys.has('D')) directions.push('ArrowRight');
    return directions;
};

window.renderGame = (canvasRef, snakeArray, foodPos, rotation, cellSize) => {
    const canvas = canvasRef;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas
    ctx.fillStyle = '#16213e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid (subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= canvas.width / cellSize; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0);
        ctx.lineTo(i * cellSize, canvas.height);
        ctx.stroke();
    }
    for (let i = 0; i <= canvas.height / cellSize; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * cellSize);
        ctx.lineTo(canvas.width, i * cellSize);
        ctx.stroke();
    }
    
    // Draw food (spinning floppy disk)
    ctx.save();
    const foodX = foodPos.x * cellSize + cellSize / 2;
    const foodY = foodPos.y * cellSize + cellSize / 2;
    ctx.translate(foodX, foodY);
    ctx.rotate(rotation);
    
    // Draw floppy disk shape
    const diskSize = cellSize * 0.7;
    ctx.fillStyle = '#4a90e2';
    ctx.strokeStyle = '#2a5a9e';
    ctx.lineWidth = 2;
    
    // Main disk body (rounded rectangle)
    ctx.beginPath();
    ctx.roundRect(-diskSize / 2, -diskSize / 2, diskSize, diskSize, 4);
    ctx.fill();
    ctx.stroke();
    
    // Center hole
    ctx.fillStyle = '#16213e';
    ctx.beginPath();
    ctx.arc(0, 0, diskSize * 0.15, 0, Math.PI * 2);
    ctx.fill();
    
    // Label area
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-diskSize * 0.3, -diskSize * 0.4, diskSize * 0.6, diskSize * 0.25, 2);
    ctx.fill();
    
    ctx.restore();
    
    // Draw snake
    snakeArray.forEach((segment, index) => {
        const x = segment.x * cellSize;
        const y = segment.y * cellSize;
        
        if (index === 0) {
            // Head - slightly larger and brighter
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 2;
        } else {
            // Body segments
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#333333';
            ctx.lineWidth = 1.5;
        }
        
        ctx.beginPath();
        ctx.roundRect(x + 1, y + 1, cellSize - 2, cellSize - 2, 3);
        ctx.fill();
        ctx.stroke();
        
        // Add eyes to head
        if (index === 0) {
            ctx.fillStyle = '#000000';
            ctx.beginPath();
            ctx.arc(x + cellSize * 0.3, y + cellSize * 0.4, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + cellSize * 0.7, y + cellSize * 0.4, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    });
};

// localStorage helper functions for Blazor interop
window.getLocalStorageItem = (key) => {
    return localStorage.getItem(key);
};

window.setLocalStorageItem = (key, value) => {
    localStorage.setItem(key, value);
};

// Polyfill for roundRect if not available
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, width, height, radius) {
        this.beginPath();
        this.moveTo(x + radius, y);
        this.lineTo(x + width - radius, y);
        this.quadraticCurveTo(x + width, y, x + width, y + radius);
        this.lineTo(x + width, y + height - radius);
        this.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        this.lineTo(x + radius, y + height);
        this.quadraticCurveTo(x, y + height, x, y + height - radius);
        this.lineTo(x, y + radius);
        this.quadraticCurveTo(x, y, x + radius, y);
        this.closePath();
    };
}
