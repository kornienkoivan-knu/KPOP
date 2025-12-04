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
        {
            id: 1,
            name: "Danylo",
            surname: "Romanovych",
            available: false,
            salary: 1000,
            category: Category.BusinessAnalyst
        },
        {
            id: 2,
            name: "Pavlo",
            surname: "Skoropadskyi",
            available: true,
            salary: 1500,
            category: Category.Developer
        },
        {
            id: 3,
            name: "Mykola",
            surname: "Mikhnovskyi",
            available: false,
            salary: 1600,
            category: Category.QA
        },
        {
            id: 4,
            name: "Jarema",
            surname: "Vyshnevetskyi",
            available: true,
            salary: 1300,
            category: Category.Designer
        }
    ];
}

function getWorkersSurnamesByCategory(category: Category): Array<string> {
    const workers = getAllWorkers();

    return workers.filter(worker => worker.category === category).map(worker => worker.surname);
}

function logWorkersNames(names: string[]): void {
    console.log("Workers surnames:");
    for (const name of names) {
        console.log(`• ${name}`);
    }
}

const developers = getWorkersSurnamesByCategory(Category.Designer);
logWorkersNames(developers);
