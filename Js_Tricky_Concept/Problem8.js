/*
TODO: Problem-8: When you order something online, there is an `orderStatus`. You should have a variable named `orderStatus`, which can be 'pending', 'shipped', 'delivered', or 'cancelled'. Log a message to the console based on the status: for 'pending', log "Your order is being processed"; for 'shipped', log "Your order is on the way"; for 'delivered', log "Your order has been delivered"; and for 'cancelled', log "Your order was cancelled".
*/

// Solution:

let orderStatus = 'shipped'; // You can change this value to test different order statuses

switch (orderStatus) {
    case 'pending':
        console.log('Your order is being processed');
        break;
    case 'shipped':
        console.log('Your order is on the way');
        break;
    case 'delivered':
        console.log('Your order has been delivered');   
    break;
    case 'cancelled':
        console.log('Your order was cancelled');
        break;
    default:
        console.log('Invalid order status');
        break;
}