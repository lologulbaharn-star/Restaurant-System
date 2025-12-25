const readline = require('readline');
const categoryManager = require('./categories');
const itemManager = require('./items');
const orderManager = require('./orders');


const re = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mainMenu() {
    console.log(`
1) Add Category
2) List Categories
3) Add Item
4) List Items
5) List Items By Category
6) Create Order
7) Add Item To Order
8) Print Invoice
0) Exit
`);

    re.question("choice: ", (answer) => {

        if (answer == '1') {
            re.question("Enter Category Name: ", (name) => {
                categoryManager.addCategory(name);
                console.log("Done"); 
                mainMenu(); 
            });
        } 

        else if (answer == '2') {
            categoryManager.listCategories();
            mainMenu();
        } 

        else if (answer == '3') {
            re.question("Enter Item Name: ", (name) => {
                re.question("Enter Price: ", (price) => {
                    categoryManager.listCategories();
                    re.question("Enter Category ID: ", (categoryId) => {
                        itemManager.addItem(name, parseFloat(price), parseInt(categoryId));
                        console.log("Item Added");
                        mainMenu();
                    });
                });
            });
        }

        else if (answer == '4') {
            itemManager.listItems();
            mainMenu();
        }

        else if (answer == '5') {
            categoryManager.listCategories();
            re.question("Enter Category ID: ", (categoryId) => {
                itemManager.listItemsByCategory(parseInt(categoryId));
                mainMenu();
            });
        }

        else if (answer == '6') {
            re.question("Enter Customer Name: ", (name) => {
                const order = orderManager.createOrder(name);
                console.log(`${name}. ${order.id}`);
                mainMenu();
            });
        }

        else if (answer == '7') {
            re.question("Enter Order ID: ", (orderId) => {
                itemManager.listItems();
                re.question("Enter Item ID: ", (itemId) => {
                    re.question("Enter Quantity: ", (qty) => {
                        const allItems = itemManager.getAllItems();
                        const item = allItems.find(item => item.id == itemId);
                        if (item) {
                            orderManager.addItemToOrder(parseInt(orderId), item, parseInt(qty));
                            console.log("Added to Order");
                        } else {
                            console.log("Item not found");
                        }
                        mainMenu();
                    });
                });
            });
        }

        else if (answer == '8') {
            re.question("Enter Order ID to print: ", (orderId) => {
                const order = orderManager.getOrderById(parseInt(orderId));
                if (order) {
                    orderManager.printInvoice(order);
                } else {
                    console.log("Order not found");
                }
                mainMenu();
            });
        }

        else if (answer == 0) {
            console.log("Exit...");
            re.close();
        }

        else {
            console.log("Invalid choice");
            mainMenu();
        }
    });
}



mainMenu();