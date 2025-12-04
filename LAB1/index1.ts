interface Worker {
    id: number;
    name: string;
    surname: string;
    available: boolean;
    salary: number;
}

function getAllWorkers(): Worker[] {
    return [
        { id: 1, name: "Danylo", surname: "Romanovych", available: false, salary: 1000 },
        { id: 2, name: "Pavlo", surname: "Skoropadskyi", available: true, salary: 1500 },
        { id: 3, name: "Mykola", surname: "Mikhnovskyi", available: false, salary: 1600 },
        { id: 4, name: "Jarema", surname: "Vyshnevetskyi", available: true, salary: 1300 }
    ];
}

function logFirstAvailable(workers: Worker[] = getAllWorkers()): void {
    console.log(`Total workers: ${workers.length}`);

    const firstAvailable = workers.find(worker => worker.available);

    if (firstAvailable) {
        console.log(
            `First available: ${firstAvailable.name} ${firstAvailable.surname}`
        );
    }

    console.log("List of workers:");

    for (const worker of workers) {
        console.log(`• ${worker.name} ${worker.surname} — Available: ${worker.available}`);
    }
}

const workersList = getAllWorkers();
console.log("Workers loaded:", workersList);

logFirstAvailable();
