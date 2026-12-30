const STORAGE_KEY = 'ecotrack.expense.v1';

export function loadExpenses() {
    const storedExpenses = localStorage.getItem(STORAGE_KEY);

    if (storedExpenses === null) {
        return [];
    }

    const expenses = JSON.parse(storedExpenses);

    if (!Array.isArray(expenses)) {
        throw new Error('Invalid expenses data in localStorage');
    }

    return expenses;
}

export function saveExpenses(expenses) {
    if (!Array.isArray(expenses)) {
        throw new Error('Expenses must be an array');
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}