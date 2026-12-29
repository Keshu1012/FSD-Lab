const EventEmitter = require('node:events')
class Button extends EventEmitter {
  addEventListener(type, fn) { this.on(type, fn) }
  click() { this.emit('click', { type: 'click', target: this }) }
}
const button = new Button()
button.on('greet', name => console.log('Hello', name))
button.once('exit', () => console.log('Goodbye'))
button.addEventListener('click', e => e.target.emit('greet', 'Keshu'))
button.click()
setTimeout(() => console.log('Timer'), 0)
setImmediate(() => console.log('Immediate'))
process.nextTick(() => console.log('Next tick'))
button.emit('exit')
console.log('Synchronous work complete')
