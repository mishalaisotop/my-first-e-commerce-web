/**
 * CSV to JS Product Data Converter
 * Reads all CSVs from the archive folder and outputs a single products.js file.
 */
const fs = require('fs');
const path = require('path');

const ARCHIVE_DIR = 'C:\\Users\\aisot\\Downloads\\archive';
const OUTPUT_FILE = path.join(__dirname, 'data', 'products.js');

// Category grouping map
const categoryGroups = {
    'Phones': 'tech',
    'Cameras': 'tech',
    'Headphones': 'tech',
    'Speakers': 'tech',
    'Televisions': 'tech',
    'Refrigerators': 'tech',
    'Mens Shirts': 'fashion',
    'Mens Formal Shoes': 'fashion',
    'Mens Sports Shoes': 'fashion',
    'Mens Innerwear': 'fashion',
    'Mens Watches': 'fashion',
    'WesternWear': 'fashion',
    'WomensFashion': 'fashion',
    'Womens Shoes': 'fashion',
    'Womens Sandals': 'fashion',
    'Womens Innerwear': 'fashion',
    'Womens Watches': 'fashion',
    'T-shirts and Polos': 'fashion',
    'Handbags and Clutches': 'fashion',
    'Home Improvement': 'home',
    'Musical Instruments': 'home',
    'Motorbike Accessories': 'home',
    'Baby Products': 'kids',
    'Kids Clothing': 'kids',
    'School Bags': 'kids',
    'Toys and Games': 'kids',
    'Make-up': 'beauty',
    'Strength Training': 'beauty',
};

function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current.trim());
    return result;
}

function processCSV(filePath, categoryName) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n').filter(l => l.trim().length > 0);
    
    // Skip header
    const products = [];
    for (let i = 1; i < lines.length; i++) {
        const fields = parseCSVLine(lines[i]);
        if (fields.length < 6) continue;
        
        let name = fields[0] || '';
        const image = fields[2] || '';
        const ratings = parseFloat(fields[3]) || 0;
        const noOfRatings = parseFloat(fields[4]) || 0;
        const price = parseFloat(fields[5]) || 0;
        
        // Clean name — truncate to 80 chars
        if (name.length > 80) name = name.substring(0, 77) + '...';
        // Remove problematic characters for JS strings
        name = name.replace(/'/g, "\\'").replace(/\\/g, '\\\\');
        
        if (!name || !image || price <= 0) continue;
        
        const group = categoryGroups[categoryName] || 'other';
        
        products.push({
            name,
            category: categoryName,
            group,
            image,
            ratings,
            noOfRatings,
            price
        });
    }
    
    return products;
}

// Main
console.log('🔄 Starting CSV conversion...');

// Ensure output dir exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const csvFiles = fs.readdirSync(ARCHIVE_DIR).filter(f => f.endsWith('.csv'));
let allProducts = [];
const categoryList = [];

csvFiles.forEach(file => {
    const categoryName = file.replace('.csv', '');
    const filePath = path.join(ARCHIVE_DIR, file);
    const products = processCSV(filePath, categoryName);
    allProducts = allProducts.concat(products);
    categoryList.push({ name: categoryName, group: categoryGroups[categoryName] || 'other', count: products.length });
    console.log(`  ✅ ${categoryName}: ${products.length} products`);
});

console.log(`\n📦 Total products: ${allProducts.length}`);
console.log(`📂 Categories: ${categoryList.length}`);

// Generate JS file
let output = '// Auto-generated product data from CSV archive\n';
output += '// Generated: ' + new Date().toISOString() + '\n\n';
output += 'const PRODUCT_CATEGORIES = ' + JSON.stringify(categoryList, null, 2) + ';\n\n';
output += 'const ALL_PRODUCTS = ' + JSON.stringify(allProducts) + ';\n';

fs.writeFileSync(OUTPUT_FILE, output, 'utf-8');
console.log(`\n✅ Output written to: ${OUTPUT_FILE}`);
console.log(`📄 File size: ${(fs.statSync(OUTPUT_FILE).size / 1024).toFixed(1)} KB`);
