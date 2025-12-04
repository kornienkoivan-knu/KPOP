function createCustomerID(name: string, id: number): string {
    return `${name}${id}`;
}

const myID: string = createCustomerID("Ivan", 9); 
console.log("myID:", myID);

let idGenerator: (name: string, id: number) => string;

idGenerator = (name: string, id: number): string => `${name}${id}`;

const newID = idGenerator("Ivan", 9);
console.log("idGenerator:", newID);

idGenerator = createCustomerID;

const assignedID = idGenerator("Mykola", 3);
console.log("idGenerator(createCustomerID):", assignedID);
