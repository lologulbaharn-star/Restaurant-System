const fs = require('fs');
const path = require('path');
const readline = require('readline');

const filePath = path.join(__dirname, 'data', 'categories.json');

// 1. 
function loadCategories() {
        if (fs.existsSync(filePath)) {
            return JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }
            return [];
        }
            


function saveCategories(categories) {
    fs.writeFileSync(filePath, JSON.stringify(categories, null, 2));
}



// 2. 
function getAllCategories() {
    return loadCategories();
}


// 3. 
function addCategory(name) {
    const categories = loadCategories();
    const newCategory = {
        id: categories.length > 0 ? categories[categories.length - 1].id + 1 : 1, 
        name: name
    };
    categories.push(newCategory);
    saveCategories(categories);
    return newCategory;
}


// 4. 
function listCategories() {
    const categories = loadCategories();
    if (categories.length === 0) {
        console.log("There are no items available");
        return;
    }
    console.log("\n--- List of Items ---");
    categories.forEach(category =>{
         console.log(`${category.id}. ${category.name}`);
    });
}


// 5. 
function findCategoryById(id) {
    const categories = loadCategories();
    return categories.find(category => category.id === id);
}




module.exports = { 
    getAllCategories, 
    addCategory, 
    listCategories, 
    findCategoryById
 };