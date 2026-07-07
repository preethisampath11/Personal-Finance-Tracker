import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

import Card from '../components/Card';
import Field from '../components/Field';
import PrimaryButton from '../components/PrimaryButton';
import ProgressBar from '../components/ProgressBar';
import SectionTitle from '../components/SectionTitle';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, getDebtPayoffPlan } from '../utils/calculations';

export default function DebtTrackerScreen() {
  const { debts, addDebt, addTransaction } = useFinance();
  const [name, setName] = useState('');
  const [balance, setBalance] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [minimumPayment, setMinimumPayment] = useState('');
  const [strategy, setStrategy] = useState('snowball');
  const [extraPayment, setExtraPayment] = useState('100');
  const [selectedDebtId, setSelectedDebtId] = useState(debts[0]?.id || '');
  const [paymentAmount, setPaymentAmount] = useState('');

  const payoff = useMemo(
    () => getDebtPayoffPlan(debts, strategy, Number(extraPayment) || 0),
    [debts, strategy, extraPayment]
  );

  const handleAddDebt = () => {
    if (!name || !Number(balance) || !Number(minimumPayment)) {
      Alert.alert('Missing details', 'Provide the debt name, balance, and minimum payment.');
      return;
    }

    addDebt({
      name,
      balance: Number(balance),
      interestRate: Number(interestRate) || 0,
      minimumPayment: Number(minimumPayment),
    });
    setName('');
    setBalance('');
    setInterestRate('');
    setMinimumPayment('');
  };

  const handleLogPayment = () => {
    const amount = Number(paymentAmount);
    if (!selectedDebtId || !amount) {
      Alert.alert('Missing details', 'Choose a debt and enter a payment amount.');
      return;
    }

    addTransaction({
      type: 'debt',
      amount,
      category: 'Debt payment',
      date: new Date().toISOString().slice(0, 10),
      notes: 'Manual debt payment',
      debtId: selectedDebtId,
    });
    setPaymentAmount('');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F1EA' }} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <Text style={{ fontSize: 26, fontWeight: '900', color: '#241C12', marginBottom: 6 }}>Debt tracker</Text>
      <Text style={{ color: '#665948', marginBottom: 16 }}>Add debts, log payments, and estimate payoff timing with snowball or avalanche logic.</Text>

      <Card style={{ marginBottom: 16 }}>
        <SectionTitle title="Add debt" subtitle="Track balances you want to pay off" />
        <Field label="Debt name" value={name} onChangeText={setName} placeholder="Credit Card" style={{ marginBottom: 12 }} />
        <Field label="Balance" value={balance} onChangeText={setBalance} keyboardType="numeric" placeholder="3200" style={{ marginBottom: 12 }} />
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Field label="Interest rate %" value={interestRate} onChangeText={setInterestRate} keyboardType="numeric" placeholder="21.9" style={{ flex: 1, marginBottom: 12 }} />
          <Field label="Minimum payment" value={minimumPayment} onChangeText={setMinimumPayment} keyboardType="numeric" placeholder="120" style={{ flex: 1, marginBottom: 12 }} />
        </View>
        <PrimaryButton title="Add debt" onPress={handleAddDebt} />
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <SectionTitle title="Payment method" subtitle="Pick an ordering strategy for extra payments" />
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
          <PrimaryButton title="Snowball" variant={strategy === 'snowball' ? 'solid' : 'outline'} onPress={() => setStrategy('snowball')} style={{ flex: 1 }} />
          <PrimaryButton title="Avalanche" variant={strategy === 'avalanche' ? 'solid' : 'outline'} onPress={() => setStrategy('avalanche')} style={{ flex: 1 }} />
        </View>
        <Field label="Extra monthly payment" value={extraPayment} onChangeText={setExtraPayment} keyboardType="numeric" placeholder="100" style={{ marginBottom: 12 }} />
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <SectionTitle title="Log payment" subtitle="Record a manual debt payment transaction" />
        <Field label="Debt id" value={selectedDebtId} onChangeText={setSelectedDebtId} placeholder={debts[0]?.id || 'debt id'} style={{ marginBottom: 12 }} />
        <Field label="Payment amount" value={paymentAmount} onChangeText={setPaymentAmount} keyboardType="numeric" placeholder="180" style={{ marginBottom: 12 }} />
        <PrimaryButton title="Log payment" onPress={handleLogPayment} />
      </Card>

      <SectionTitle title="Current debts" subtitle="Balances and minimum payments" />
      {debts.map((debt) => (
        <Card key={debt.id} style={{ marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
            <Text style={{ fontWeight: '800', color: '#241C12' }}>{debt.name}</Text>
            <Text style={{ color: '#6C6050' }}>{formatCurrency(debt.balance)}</Text>
          </View>
          <Text style={{ color: '#6C6050', marginBottom: 10 }}>
            APR {debt.interestRate}% · Minimum {formatCurrency(debt.minimumPayment)}
          </Text>
          <ProgressBar progress={Math.max(0, 1 - debt.balance / (debt.balance + 4000))} color="#8E4B9F" />
        </Card>
      ))}

      <Card>
        <SectionTitle title="Payoff timeline" subtitle={`Estimated with ${strategy} strategy`} />
        <Text style={{ color: '#665948', marginBottom: 10 }}>
          Total estimated interest: {formatCurrency(payoff.totalInterest)}
        </Text>
        {payoff.plan.slice(0, 6).map((month) => (
          <View key={month.month} style={{ marginBottom: 10 }}>
            <Text style={{ fontWeight: '800', color: '#241C12', marginBottom: 4 }}>Month {month.month}</Text>
            {month.monthSnapshot.map((snapshot) => (
              <Text key={snapshot.name} style={{ color: '#665948' }}>
                {snapshot.name}: {formatCurrency(snapshot.balance)} remaining after {formatCurrency(snapshot.payment)} payment
              </Text>
            ))}
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}