const calculateFine = (due_date = new Date()) => {
    const now = new Date();

    const diffMillis = now - due_date;

    if(diffMillis <= 0) return 0;
    
    const overDueDays = Math.ceil(diffMillis / (1000 * 60 * 6 * 24));

    return overDueDays * 50;

}

export {calculateFine}