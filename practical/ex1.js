//Code 
// Create a custom EventEmitter that triggers “greet” or “exit”.
const EventEmitter = require('events');
const s = new EventEmitter();
s.on('greet', (name) => {
    console.log(`This is ${name} from Ai&Ml (A)`);
});
s.emit('greet', 'Abhay');
s.on('exit', (site) => {
    console.log(`Thanks for visiting ${site}`);
});
s.emit('exit', 'Amazon');

// Simulate DOM-like event handling in Node.js using EventEmitter
class Button extends EventEmitter {
    click() {
        console.log('Button clicked!!');
        // Trigger the click event
        this.emit('click', 'User clicked the button');
    } 
}
const b = new Button();
b.on('click', (event) => {
    console.log(`Button Event: ${event}`);
});
b.click();

// Event Loop using process.nextTick(), setTimeout() andsetImmediate()
console.log('\n--- Event Loop Demonstration ---');
console.log('1. Synchronous code');
process.nextTick(() => {
    console.log('2. process.nextTick()');
});
setTimeout(() => {
    console.log('3. setTimeout()');
}, 0);
setImmediate(() => {
    console.log('4. setImmediate()');
});
console.log('5. Synchronous code completed');

