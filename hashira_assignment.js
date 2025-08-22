const fs = require('fs');

/**
 * @param {string} value 
 * @param {number} base 
 * @returns {number}
 */
function convertToDecimal(value, base) {
    return parseInt(value, base);
}

/**
 * @param {Array} points 
 * @param {number} k 
 * @returns {number}
 */
function lagrangeInterpolation(points, k) {
    const selectedPoints = points.slice(0, k);
    
    let result = 0;
    
    for (let i = 0; i < selectedPoints.length; i++) {
        const [xi, yi] = selectedPoints[i];
        let term = yi;
        
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                const [xj] = selectedPoints[j];
                term = term * (0 - xj) / (xi - xj);
            }
        }
        
        result += term;
    }
    
    return Math.round(result);
}

/**
 * @param {string} filename 
 */
function solveSecretSharing(filename) {
    try {
        const data = JSON.parse(fs.readFileSync(filename, 'utf8'));
        
        const n = data.keys.n;
        const k = data.keys.k;
        
        const points = [];
        
        for (let i = 1; i <= n; i++) {
            if (data[i.toString()]) {
                const x = i;
                const base = parseInt(data[i.toString()].base);
                const encodedValue = data[i.toString()].value;
                const y = convertToDecimal(encodedValue, base);
                
                points.push([x, y]);
            }
        }
        
        const secret = lagrangeInterpolation(points, k);
        
        console.log(`Secret (constant term c): ${secret}`);
        
        return secret;
        
    } catch (error) {
        console.error(`Error processing ${filename}:`, error.message);
    }
}


solveSecretSharing('testcase1.json');
solveSecretSharing('testcase2.json');