interface Person {
    name: string;
    email: string;
}

interface Librarian extends Person {
    department: string;
    assistCustomer: (custName: string) => void;
}

class UniversityLibrarian implements Librarian {
    name: string;
    email: string;
    department: string;

    constructor(name: string, email: string, department: string) {
        this.name = name;
        this.email = email;
        this.department = department;
    }

    assistCustomer = (custName: string): void => {
        console.log(`${this.name} is assisting ${custName}`);
    };
}

// const favoriteLibrarian: Librarian = {
//     name: "Olena Shevchenko",
//     email: "olena.shevchenko@library.com",
//     department: "Literature",
//     assistCustomer: (custName: string) => {
//         console.log(`Assisting customer: ${custName}`);
//     }
// };

const favoriteLibrarian: Librarian = new UniversityLibrarian(
    "Olena Shevchenko",
    "olena.shevchenko@library.com",
    "Literature"
);

favoriteLibrarian.assistCustomer("Ivan Ivanov");
