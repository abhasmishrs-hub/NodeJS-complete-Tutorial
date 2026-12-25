import { EventEmitter } from 'node:events';

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();
myEmitter.on('event', () => {
  console.log('an event occurred!');
  setTimeout(() => {
    console.log("band karde bhai aab toh ::");
  }, 3000);
});
myEmitter.emit('event');
console.log("the script is running:")
myEmitter.emit("event");