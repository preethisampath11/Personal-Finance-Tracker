export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export function getTransactionTotals(transactions) {
  return transactions.reduce(
    (totals, transaction) => {
      if (transaction.type === 'income') totals.income += Number(transaction.amount) || 0;
      if (transaction.type === 'expense') totals.expense += Number(transaction.amount) || 0;
      if (transaction.type === 'savings') totals.savings += Number(transaction.amount) || 0;
      if (transaction.type === 'debt') totals.debt += Number(transaction.amount) || 0;
      return totals;
    },
    { income: 0, expense: 0, savings: 0, debt: 0 }
  );
}

export function getNetBalance(totals) {
  return totals.income - totals.expense - totals.savings - totals.debt;
}

export function getGoalProgress(goal) {
  const progress = goal.targetAmount === 0 ? 0 : goal.savedAmount / goal.targetAmount;
  return Math.max(0, Math.min(1, progress));
}

export function getDebtPayoffPlan(debts, strategy, extraPayment) {
  const activeDebts = debts
    .map((debt) => ({
      ...debt,
      balance: Number(debt.balance) || 0,
      interestRate: Number(debt.interestRate) || 0,
      minimumPayment: Number(debt.minimumPayment) || 0,
    }))
    .filter((debt) => debt.balance > 0);

  const order = [...activeDebts].sort((left, right) => {
    if (strategy === 'avalanche') {
      return right.interestRate - left.interestRate;
    }
    return left.balance - right.balance;
  });

  const monthRate = (debt) => debt.interestRate / 100 / 12;
  const monthlyBudget = order.reduce((sum, debt) => sum + debt.minimumPayment, 0) + extraPayment;
  const plan = [];
  let month = 0;
  let totalInterest = 0;

  while (order.some((debt) => debt.balance > 0) && month < 360) {
    month += 1;
    let availableExtra = Math.max(0, monthlyBudget - order.reduce((sum, debt) => sum + debt.minimumPayment, 0));
    const monthSnapshot = [];

    order.forEach((debt) => {
      if (debt.balance <= 0) return;

      const interest = debt.balance * monthRate(debt);
      debt.balance += interest;
      totalInterest += interest;

      let payment = Math.min(debt.minimumPayment, debt.balance);
      if (availableExtra > 0) {
        const extra = Math.min(availableExtra, debt.balance - payment);
        payment += extra;
        availableExtra -= extra;
      }

      debt.balance = Math.max(0, debt.balance - payment);
      monthSnapshot.push({
        name: debt.name,
        balance: debt.balance,
        payment,
      });
    });

    plan.push({ month, monthSnapshot });
  }

  return { plan, totalInterest };
}