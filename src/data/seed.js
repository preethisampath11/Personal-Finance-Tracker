export const seedTransactions = [
  {
    id: 'tx-1',
    type: 'income',
    amount: 4200,
    category: 'Salary',
    date: '2026-07-01',
    notes: 'Monthly paycheck',
  },
  {
    id: 'tx-2',
    type: 'expense',
    amount: 860,
    category: 'Rent',
    date: '2026-07-02',
    notes: 'Apartment rent',
  },
  {
    id: 'tx-3',
    type: 'savings',
    amount: 500,
    category: 'Emergency Fund',
    date: '2026-07-03',
    notes: 'Auto transfer',
    goalId: 'goal-1',
  },
  {
    id: 'tx-4',
    type: 'debt',
    amount: 180,
    category: 'Credit Card',
    date: '2026-07-04',
    notes: 'Card payment',
    debtId: 'debt-1',
  },
];

export const seedGoals = [
  {
    id: 'goal-1',
    name: 'Emergency Fund',
    targetAmount: 5000,
    savedAmount: 1350,
    deadline: '2026-12-31',
  },
  {
    id: 'goal-2',
    name: 'Travel Fund',
    targetAmount: 3000,
    savedAmount: 800,
    deadline: '2026-10-01',
  },
];

export const seedDebts = [
  {
    id: 'debt-1',
    name: 'Credit Card',
    balance: 3200,
    interestRate: 21.9,
    minimumPayment: 120,
  },
  {
    id: 'debt-2',
    name: 'Car Loan',
    balance: 8100,
    interestRate: 6.4,
    minimumPayment: 220,
  },
];