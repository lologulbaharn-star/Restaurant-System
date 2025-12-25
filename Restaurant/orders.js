const fs = require('fs');
const path = require('path');
const readline = require('readline');

const filePath = path.join(__dirname, 'data', 'orders.json');


// 1.
function loadOrders() {
    if (fs.existsSync(filePath)) {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }  
        return [];
}

function saveOrders(orders) {
    fs.writeFileSync(filePath, JSON.stringify(orders, null, 2));
}


// 2. 
function createOrder(customerName) {
    const orders = loadOrders();
    const newOrder = {
        id: orders.length > 0 ? orders[orders.length - 1].id + 1 : 1,
        customerName: customerName,
        orderItems: []
    };
    orders.push(newOrder);
    saveOrders(orders);
    return newOrder;
}


// 3. 
function addItemToOrder(orderId, item, qty) {
    if (qty <= 0) return false;
    const orders = loadOrders();
    const order = orders.find (o => o.id === orderId);

    if (order === -1) return false;

    const lineTotal = item.price * qty;
    orders[order].orderItems.push({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty: qty,
        lineTotal: item.price * qty
    });

    saveOrders(orders);
    return true;
}


// 4. 
function getOrderById(orderId) {
    return loadOrders().find(o => o.id === orderId);
}


// 5. 
function getOrderTotal(order) {
    return order.orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
}

// 6.
function printInvoice(order) {
    console.log(`${order.id}`);
    console.log(`${order.customerName}`);
    order.orderItems.forEach(item => {
        console.log(`${item.name} | ${item.price} x ${item.qty} = ${item.lineTotal}`);
    });
    console.log(`${getOrderTotal(order)}`);
}




module.exports = { 
    createOrder, 
    addItemToOrder, 
    getOrderById, 
    printInvoice 
};