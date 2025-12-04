interface PrizeLogger {
    (prize: string): void;
}

interface Worker {
    id: number;
    name: string;
    surname: string;
    available: boolean;
    salary: number;
    markPrize?: PrizeLogger; 
}

const logPrize: PrizeLogger = (prize: string): void => {
    console.log(`Prize awarded: ${prize}`);
};

const worker1: Worker = {
    id: 1,
    name: "Danylo",
    surname: "Romanovych",
    available: true,
    salary: 1000,
    markPrize: logPrize
};

worker1.markPrize?.("Best Developer");
