interface Person {
    name: string;
    email: string;
}

interface Author extends Person {
    numBooksPublished: number;
}

interface Librarian extends Person {
    department: string;
    assistCustomer: (custName: string) => void;
}

const favoriteAuthor: Author = {
    name: "J.K. Rowling",
    email: "jkrowling@example.com",
    numBooksPublished: 7
};

console.log("Favorite Author:", favoriteAuthor);

const favoriteLibrarian: Librarian = {
    name: "Olena Shevchenko",
    email: "olena.shevchenko@library.com",
    department: "Literature",
    assistCustomer: (custName: string) => {
        console.log(`Assisting customer: ${custName}`);
    }
};

console.log("Favorite Librarian:", favoriteLibrarian);

favoriteLibrarian.assistCustomer("Ivan Ivanov");
