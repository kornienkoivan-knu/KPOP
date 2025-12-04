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


function getWorkerByID(id: number): Worker | undefined {
    return getAllWorkers().find(worker => worker.id === id);
}

function PrintWorker(worker: Worker): void {
    console.log(`${worker.name} ${worker.surname} got salary ${worker.salary}`);
}

const worker1 = getWorkerByID(2);
if (worker1) {
    PrintWorker(worker1); 
}

const worker2 = getWorkerByID(5);
if (!worker2) {
    console.log("Worker not found");
}
