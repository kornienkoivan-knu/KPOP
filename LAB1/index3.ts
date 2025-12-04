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

function logDevelopers(): void {
    const workers = getAllWorkers();

    console.log("Developers:");

    workers
        .filter(worker => worker.category === Category.Developer)
        .forEach(worker =>
            console.log(`• ${worker.name} ${worker.surname}`)
        );
}

function getWorkerByID(id: number): { name: string; surname: string; salary: number } | undefined {
    const workers = getAllWorkers();

    const worker = workers.find(w => w.id === id); 

    if (!worker) return undefined;

    return {
        name: worker.name,
        surname: worker.surname,
        salary: worker.salary
    };
}

logDevelopers();
console.log(getWorkerByID(2));
