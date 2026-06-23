import { createRequire } from "module";
const require = createRequire(import.meta.url);

const EventEmitter = require('node:events');

const eventEmitter = new EventEmitter();

eventEmitter.on('start', (start, end) => {
  console.log(`started from ${start} to ${end}`);
});

eventEmitter.emit('start', 6, 7);

