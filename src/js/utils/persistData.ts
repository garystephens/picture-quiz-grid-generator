class PersistData {
    private readonly name: string;
    private readonly storage: Storage;

    constructor(name: string) {
        this.name = name;
        this.storage = window.localStorage;
    }

    get(): string | null {
        return this.storage.getItem(this.name);
    }

    getBoolean(): boolean | null {
        const value = this.get();
        if (value) {
            return value === 'true';
        }
        return null;
    }

    getNumber(): number | null {
        const value = this.get();
        if (value) {
            return Number(value);
        }
        return null;
    }

    set(value: string | number | boolean): void {
        this.storage.removeItem(this.name);
        try {
            this.storage.setItem(this.name, String(value));
        } catch {
            console.warn(
                `Data for '${this.name}' couldn't be persisted to storage (it may be simply too large)`
            );
        }
    }

    clear(): void {
        this.storage.removeItem(this.name);
    }
}

export default PersistData;
