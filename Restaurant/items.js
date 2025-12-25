const fs = require('fs');
const path = require('path');
const readline = require('readline');

const filePath = path.join(__dirname, 'data', 'items.json');


// 1. 
function loadItems() {
    if (fs.existsSync(filePath)) {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
        return [];
}

function saveItems(items) {
    fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
}


// 2. 
function getAllItems() {
    return loadItems();
}


// 3. 
function addItem(name, price, categoryId) {
    if (price <= 0){
        console.log("price error");
        return null; 
    } 

    const items = loadItems();
    const newItem = {
        id: items.length > 0 ? items[items.length - 1].id + 1 : 1,
        name:name,
        price: price,
        categoryId: categoryId
    };
    items.push(newItem);
    saveItems(items);
    return newItem;
}


// 4. 
function listItems() {
    const items = loadItems();
    if (items.length === 0) {
        console.log("There are no meals available");
        return;
    }
    items.forEach(item => {
      console.log(`${item.id}. ${item.name} - ${item.price}`);
    });
 }  


// 5. 
function listItemsByCategory(categoryId) {
    const items = loadItems();
    const filtered = items.filter(item => item.categoryId === categoryId);
    if (filteredItems.length === 0) {
        console.log("There are no meals available for this category");
    } else {
        filtered.forEach(item => {
            console.log(`${item.id}. ${item.name}. ${item.price}`);
    });
    }
}




module.exports = { 
    getAllItems, 
    addItem, 
    listItems, 
    listItemsByCategory
 };