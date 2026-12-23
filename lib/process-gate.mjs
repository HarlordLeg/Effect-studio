import os from 'node:os';
// Every texture, icon and metadata request may start a native program. Without a
// common queue a handful of visitors could start hundreds at the same time.
export class ProcessGate {
  constructor(slots = Math.max(2, Math.floor(os.availableParallelism() / 2)), waiting = 128) {
    Object.assign(this, { slots, waiting, active: 0, queue: [] });
  }
  async run(work) {
    if (this.active >= this.slots) {
      if (this.queue.length >= this.waiting)
        throw Object.assign(new Error('Сервер занят, повторите через минуту'), { statusCode: 503, retryAfter: 30 });
      await new Promise(resolve => this.queue.push(resolve));
    } else this.active++;
    try {
      return await work();
    } finally {
      const next = this.queue.shift();
      if (next) next();
      else this.active--;
    }
  }
}
