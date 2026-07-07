import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { seedDebts, seedGoals, seedTransactions } from '../data/seed';
import { getTransactionTotals, getNetBalance } from '../utils/calculations';
import { loadStoredState, saveStoredState } from '../utils/storage';

const STORAGE_KEYS = {
  transactions: '@finance/transactions',
  goals: '@finance/goals',
  debts: '@finance/debts',
};

const FinanceContext = createContext(null);

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function applyLinkedTransactionEffects(transaction, direction, goals, debts) {
  const amount = Number(transaction.amount) || 0;

  if (transaction.type === 'savings' && transaction.goalId) {
    goals.forEach((goal) => {
      if (goal.id === transaction.goalId) {
        goal.savedAmount = Math.max(0, Number(goal.savedAmount) + direction * amount);
      }
    });
  }

  if (transaction.type === 'debt' && transaction.debtId) {
    debts.forEach((debt) => {
      if (debt.id === transaction.debtId) {
        debt.balance = Math.max(0, Number(debt.balance) - direction * amount);
      }
    });
  }
}

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(seedTransactions);
  const [goals, setGoals] = useState(seedGoals);
  const [debts, setDebts] = useState(seedDebts);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      const [storedTransactions, storedGoals, storedDebts] = await Promise.all([
        loadStoredState(STORAGE_KEYS.transactions, seedTransactions),
        loadStoredState(STORAGE_KEYS.goals, seedGoals),
        loadStoredState(STORAGE_KEYS.debts, seedDebts),
      ]);

      setTransactions(storedTransactions);
      setGoals(storedGoals);
      setDebts(storedDebts);
      setIsLoaded(true);
    }

    load();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    saveStoredState(STORAGE_KEYS.transactions, transactions);
  }, [isLoaded, transactions]);

  useEffect(() => {
    if (!isLoaded) return;
    saveStoredState(STORAGE_KEYS.goals, goals);
  }, [isLoaded, goals]);

  useEffect(() => {
    if (!isLoaded) return;
    saveStoredState(STORAGE_KEYS.debts, debts);
  }, [isLoaded, debts]);

  const addTransaction = (transaction) => {
    const normalized = {
      id: makeId('tx'),
      type: 'expense',
      amount: 0,
      category: 'General',
      date: new Date().toISOString().slice(0, 10),
      notes: '',
      ...transaction,
    };

    setTransactions((current) => [normalized, ...current]);

    setGoals((current) => {
      const nextGoals = current.map((goal) => ({ ...goal }));
      applyLinkedTransactionEffects(normalized, 1, nextGoals, []);
      return nextGoals;
    });

    setDebts((current) => {
      const nextDebts = current.map((debt) => ({ ...debt }));
      applyLinkedTransactionEffects(normalized, 1, [], nextDebts);
      return nextDebts;
    });
  };

  const updateTransaction = (transactionId, updates) => {
    setTransactions((current) => {
      const existing = current.find((transaction) => transaction.id === transactionId);
      if (!existing) return current;

      const updated = { ...existing, ...updates };
      setGoals((goalState) => {
        const nextGoals = goalState.map((goal) => ({ ...goal }));
        applyLinkedTransactionEffects(existing, -1, nextGoals, []);
        applyLinkedTransactionEffects(updated, 1, nextGoals, []);
        return nextGoals;
      });
      setDebts((debtState) => {
        const nextDebts = debtState.map((debt) => ({ ...debt }));
        applyLinkedTransactionEffects(existing, -1, [], nextDebts);
        applyLinkedTransactionEffects(updated, 1, [], nextDebts);
        return nextDebts;
      });

      return current.map((transaction) => (transaction.id === transactionId ? updated : transaction));
    });
  };

  const deleteTransaction = (transactionId) => {
    setTransactions((current) => {
      const existing = current.find((transaction) => transaction.id === transactionId);
      if (!existing) return current;

      setGoals((goalState) => {
        const nextGoals = goalState.map((goal) => ({ ...goal }));
        applyLinkedTransactionEffects(existing, -1, nextGoals, []);
        return nextGoals;
      });
      setDebts((debtState) => {
        const nextDebts = debtState.map((debt) => ({ ...debt }));
        applyLinkedTransactionEffects(existing, -1, [], nextDebts);
        return nextDebts;
      });

      return current.filter((transaction) => transaction.id !== transactionId);
    });
  };

  const addGoal = (goal) => {
    setGoals((current) => [
      {
        id: makeId('goal'),
        name: '',
        targetAmount: 0,
        savedAmount: 0,
        deadline: '',
        ...goal,
      },
      ...current,
    ]);
  };

  const addDebt = (debt) => {
    setDebts((current) => [
      {
        id: makeId('debt'),
        name: '',
        balance: 0,
        interestRate: 0,
        minimumPayment: 0,
        ...debt,
      },
      ...current,
    ]);
  };

  const updateGoalProgress = (goalId, contribution) => {
    setGoals((current) =>
      current.map((goal) =>
        goal.id === goalId ? { ...goal, savedAmount: Number(goal.savedAmount) + Number(contribution) } : goal
      )
    );
  };

  const totals = useMemo(() => getTransactionTotals(transactions), [transactions]);
  const netBalance = useMemo(() => getNetBalance(totals), [totals]);

  const value = {
    transactions,
    goals,
    debts,
    totals,
    netBalance,
    isLoaded,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addGoal,
    addDebt,
    setGoals,
    setDebts,
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
}