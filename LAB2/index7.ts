abstract class ReferenceItem {
    constructor(public title: string, protected year: number) {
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

    abstract printCitation(): void;
}



class Encyclopedia extends ReferenceItem {
    constructor(title: string, year: number, public edition: number) {
        super(title, year);
    }

    printItem(): void {
        super.printItem();
        console.log(`Edition: ${this.edition} (${this.year})`);
    }

    printCitation(): void {
        console.log(`${this.title} - ${this.year}`);
    }
}

const refBook = new Encyclopedia("Encyclopedia Name", 2025, 3);
refBook.printItem();
refBook.printCitation();

refBook.publisher = "O'Reilly";
console.log("Publisher:", refBook.publisher);
