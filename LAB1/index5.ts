enum Category {
    BusinessAnalyst,
    Developer,
    Designer,
    QA,
    ScrumMaster
}

interface Worker {
    id: number;
    name: string;
    surname: string;
    available: boolean;
    salary: number;
    category: Category;
}

function getAllWorkers(): Worker[] {
    return [
        { id: 1, name: "Danylo", surname: "Romanovych", available: false, salary: 1000, category: Category.BusinessAnalyst },
        { id: 2, name: "Pavlo", surname: "Skoropadskyi", available: true, salary: 1500, category: Category.Developer },
        { id: 3, name: "Mykola", surname: "Mikhnovskyi", available: false, salary: 1600, category: Category.QA },
        { id: 4, name: "Jarema", surname: "Vyshnevetskyi", available: true, salary: 1300, category: Category.Designer }
    ];
}

function createCustomer(name: string, age?: number, city?: string): void {
    console.log(`Customer name: ${name}`);
    if (age !== undefined) {
        console.log(`Customer age: ${age}`);
    }
    if (city !== undefined) {
        console.log(`Customer city: ${city}`);
    }
}

createCustomer("Ivan");
createCustomer("Ivan", 25);
createCustomer("Ivan", 25, "Kyiv");

function getWorkersSurnamesByCategory(category: Category = Category.Designer): string[] {
    return getAllWorkers()
        .filter(worker => worker.category === category)
        .map(worker => worker.surname);
}

console.log("Default category surnames:", getWorkersSurnamesByCategory());

function logFirstAvailable(workers: Worker[] = getAllWorkers()): void {
    console.log(`Total workers: ${workers.length}`);
    const firstAvailable = workers.find(worker => worker.available);
    if (firstAvailable) {
        console.log(`First available: ${firstAvailable.name} ${firstAvailable.surname}`);
    }
    console.log("List of workers:");
    for (const worker of workers) {
        console.log(`• ${worker.name} ${worker.surname} — Available: ${worker.available}`);
    }
}

logFirstAvailable();

function getWorkerByID(id: number): Worker | undefined {
    return getAllWorkers().find(worker => worker.id === id);
}

function checkoutWorkers(customer: string, ...workerIDs: number[]): string[] {
    console.log(`Customer: ${customer}`);
    const availableWorkers: string[] = [];

    for (const id of workerIDs) {
        const worker = getWorkerByID(id);
        if (worker && worker.available) {
            availableWorkers.push(`${worker.name} ${worker.surname}`);
        }
    }

    return availableWorkers;
}

const myWorkers = checkoutWorkers("Ivan", 1, 2, 3, 4);

myWorkers.forEach(workerName => {
    console.log(`Available worker: ${workerName}`);
});
