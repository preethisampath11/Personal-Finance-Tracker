import React from 'react';
import { ScrollView, Text, View } from 'react-native';

import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import SectionTitle from '../components/SectionTitle';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, getGoalProgress } from '../utils/calculations';

const mix = [
  { label: 'Income', color: '#1F5C4E', key: 'income' },
  { label: 'Expenses', color: '#D96C3A', key: 'expense' },
  { label: 'Savings', color: '#3B7DD8', key: 'savings' },
  { label: 'Debt', color: '#8E4B9F', key: 'debt' },
];

function Stat({ label, value, color }) {
  return (
    <View style={{ flex: 1, minWidth: '48%', marginBottom: 12 }}>
      <Text style={{ color: '#736455', marginBottom: 6 }}>{label}</Text>
      <View style={{ backgroundColor: color, borderRadius: 18, padding: 14 }}>
        <Text style={{ color: '#FFF9F0', fontSize: 18, fontWeight: '800' }}>{formatCurrency(value)}</Text>
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const { totals, netBalance, transactions, goals, debts } = useFinance();
  const totalFlow = totals.income + totals.expense + totals.savings + totals.debt || 1;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F1EA' }} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <Text style={{ fontSize: 30, fontWeight: '900', color: '#241C12', marginBottom: 4 }}>Personal Finance</Text>
      <Text style={{ color: '#665948', marginBottom: 18 }}>Track income, expenses, goals, and debt locally on device.</Text>

      <Card style={{ marginBottom: 16 }}>
        <SectionTitle title="Overview" subtitle="Current balances from your saved transactions" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <Stat label="Total income" value={totals.income} color="#1F5C4E" />
          <Stat label="Total expenses" value={totals.expense} color="#D96C3A" />
          <Stat label="Total savings" value={totals.savings} color="#3B7DD8" />
          <Stat label="Net balance" value={netBalance} color="#241C12" />
        </View>
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <SectionTitle title="Visual summary" subtitle="Simple allocation view across your recorded activity" />
        {mix.map((item) => {
          const value = totals[item.key];
          const progress = value / totalFlow;
          return (
            <View key={item.key} style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                <Text style={{ color: '#44382C', fontWeight: '700' }}>{item.label}</Text>
                <Text style={{ color: '#7D6D5A' }}>{formatCurrency(value)}</Text>
              </View>
              <ProgressBar progress={progress} color={item.color} />
            </View>
          );
        })}
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <SectionTitle title="Savings goals" subtitle="Progress toward every target" />
        {goals.map((goal) => (
          <View key={goal.id} style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={{ fontWeight: '700', color: '#241C12' }}>{goal.name}</Text>
              <Text style={{ color: '#6C6050' }}>
                {formatCurrency(goal.savedAmount)} / {formatCurrency(goal.targetAmount)}
              </Text>
            </View>
            <ProgressBar progress={getGoalProgress(goal)} color="#3B7DD8" />
          </View>
        ))}
      </Card>

      <Card>
        <SectionTitle title="Debt overview" subtitle="Current balances and monthly obligations" />
        {debts.map((debt) => (
          <View key={debt.id} style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={{ fontWeight: '700', color: '#241C12' }}>{debt.name}</Text>
              <Text style={{ color: '#6C6050' }}>{formatCurrency(debt.balance)}</Text>
            </View>
            <ProgressBar progress={Math.max(0, 1 - debt.balance / (debt.balance + 3000))} color="#8E4B9F" />
          </View>
        ))}
      </Card>

      <Card style={{ marginTop: 16 }}>
        <SectionTitle title="Recent activity" subtitle={`${transactions.length} saved entries`} />
        {transactions.slice(0, 3).map((transaction) => (
          <View key={transaction.id} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
            <View>
              <Text style={{ fontWeight: '700', color: '#241C12' }}>{transaction.category}</Text>
              <Text style={{ color: '#6C6050' }}>{transaction.type} · {transaction.date}</Text>
            </View>
            <Text style={{ fontWeight: '800', color: transaction.type === 'expense' ? '#D96C3A' : '#1F5C4E' }}>
              {formatCurrency(transaction.amount)}
            </Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}