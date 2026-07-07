import React, { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

import Card from '../components/Card';
import Field from '../components/Field';
import PrimaryButton from '../components/PrimaryButton';
import SectionTitle from '../components/SectionTitle';
import { useFinance } from '../context/FinanceContext';

const transactionTypes = ['income', 'expense', 'savings', 'debt'];

export default function AddTransactionScreen({ route, navigation }) {
  const { transactions, goals, debts, addTransaction, updateTransaction } = useFinance();
  const editingTransaction = route?.params?.transactionId
    ? transactions.find((transaction) => transaction.id === route.params.transactionId)
    : null;

  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('General');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [notes, setNotes] = useState('');
  const [goalId, setGoalId] = useState('');
  const [debtId, setDebtId] = useState('');

  useEffect(() => {
    if (!editingTransaction) return;
    setType(editingTransaction.type);
    setAmount(String(editingTransaction.amount));
    setCategory(editingTransaction.category);
    setDate(editingTransaction.date);
    setNotes(editingTransaction.notes || '');
    setGoalId(editingTransaction.goalId || '');
    setDebtId(editingTransaction.debtId || '');
  }, [editingTransaction]);

  const relatedOptions = useMemo(() => {
    if (type === 'savings') return goals;
    if (type === 'debt') return debts;
    return [];
  }, [type, goals, debts]);

  const handleSave = () => {
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      Alert.alert('Invalid amount', 'Enter a positive amount.');
      return;
    }

    const payload = {
      type,
      amount: numericAmount,
      category,
      date,
      notes,
      goalId: type === 'savings' ? goalId : undefined,
      debtId: type === 'debt' ? debtId : undefined,
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, payload);
      Alert.alert('Updated', 'Transaction changes were saved locally.');
      navigation.navigate('History');
      return;
    }

    addTransaction(payload);
    Alert.alert('Saved', 'Transaction added to local storage.');
    setAmount('');
    setCategory('General');
    setNotes('');
    setGoalId('');
    setDebtId('');
    setType('expense');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F1EA' }} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <Text style={{ fontSize: 26, fontWeight: '900', color: '#241C12', marginBottom: 6 }}>
        {editingTransaction ? 'Edit transaction' : 'Add transaction'}
      </Text>
      <Text style={{ color: '#665948', marginBottom: 16 }}>Capture manual entries for income, expenses, savings, and debt.</Text>

      <Card>
        <SectionTitle title="Transaction details" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          {transactionTypes.map((option) => (
            <PrimaryButton
              key={option}
              title={option}
              variant={type === option ? 'solid' : 'outline'}
              onPress={() => setType(option)}
              style={{ minWidth: 100, marginBottom: 8 }}
            />
          ))}
        </View>

        <Field label="Amount" keyboardType="numeric" value={amount} onChangeText={setAmount} placeholder="0" style={{ marginBottom: 12 }} />
        <Field label="Category" value={category} onChangeText={setCategory} placeholder="Groceries, Salary, Rent" style={{ marginBottom: 12 }} />
        <Field label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" style={{ marginBottom: 12 }} />
        <Field label="Notes" value={notes} onChangeText={setNotes} placeholder="Optional notes" style={{ marginBottom: 12 }} />

        {type === 'savings' ? (
          <Field
            label="Savings goal id"
            value={goalId}
            onChangeText={setGoalId}
            placeholder={relatedOptions[0]?.id || 'goal id'}
            style={{ marginBottom: 12 }}
          />
        ) : null}

        {type === 'debt' ? (
          <Field
            label="Debt id"
            value={debtId}
            onChangeText={setDebtId}
            placeholder={relatedOptions[0]?.id || 'debt id'}
            style={{ marginBottom: 12 }}
          />
        ) : null}

        <PrimaryButton title={editingTransaction ? 'Save changes' : 'Add entry'} onPress={handleSave} />
      </Card>
    </ScrollView>
  );
}