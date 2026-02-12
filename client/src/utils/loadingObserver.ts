type Listener = (isLoading: boolean) => void;

class LoadingObserver {
    private listeners: Listener[] = [];
    private activeRequests = 0;

    subscribe(listener: Listener) {
        this.listeners.push(listener);
    }

    unsubscribe(listener: Listener) {
        this.listeners = this.listeners.filter((l) => l !== listener);
    }

    notify() {
        const isLoading = this.activeRequests > 0;
        this.listeners.forEach((listener) => listener(isLoading));
    }

    addRequest() {
        this.activeRequests++;
        this.notify();
    }

    removeRequest() {
        if (this.activeRequests > 0) {
            this.activeRequests--;
        }
        this.notify();
    }
}

const loadingObserver = new LoadingObserver();
export default loadingObserver;
