export class EventBus {
    constructor() {
        this.registry = new Map();
    }

    subscribe(event, handler) {
        const exists = this.registry.has(event);

        if (exists) {
            const handlers = this.registry.get(event);

            handlers.add(handler);
        } else {
            const newHandlerSet = new Set([handler]);
            this.registry.set(event, newHandlerSet);
        }
    }

    unsubscribe(event, handler) {
        const handlers = this.registry.get(event);

        if (!handlers) return;

        handlers.delete(handler);
    }

    emit(event, ...args) {
        const handlers = this.registry.get(event);

        if (!handlers) {
            console.warn('[Event bus] No handlers assigned for event', event);
            return;
        }

        for (let handler of handlers) {
            try {
                handler(...args);
            } catch (e) {
                console.error('[Event bus] caught an error: ', e);
            }
        }
    }
}
