class EventBus {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
  }

  off(event, listener) {
    this.events[event] = this.events[event]?.filter(l => l !== listener);
  }

  emit(event, data) {
    this.events[event]?.forEach(listener => listener(data));
  }
}

// Usage
const bus = new EventBus();
bus.on("login", user => console.log(`${user} logged in`));
bus.emit("login", "Arghya");