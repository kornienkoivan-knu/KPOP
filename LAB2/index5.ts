class ReferenceItem {
    constructor(public title: string, private year: number) {
        console.log('Creating a new ReferenceItem ...');
    }

    private _publisher: string = '';

    get publisher(): string {
        return this._publisher.toUpperCase();
    }

    set publisher(newPublisher: string) {
        this._publisher = newPublisher;
    }

    static department: string = "Literature";

    printItem(): void {
        console.log(`${this.title} was published in ${this.year}`);
        console.log(`Department: ${ReferenceItem.department}`);
    }
}

const ref = new ReferenceItem("Handbook Name", 2025);

ref.printItem();

ref.publisher = "O'Reilly";
console.log("Publisher:", ref.publisher); 
