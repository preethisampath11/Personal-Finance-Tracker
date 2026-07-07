import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';

import Card from '../components/Card';
import Field from '../components/Field';
import PrimaryButton from '../components/PrimaryButton';
import SectionTitle from '../components/SectionTitle';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/calculations';

export default function HistoryScreen({ navigation }) {
  const { transactions, deleteTransaction } = useFinance();
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
      const matchesCategory = !categoryFilter || transaction.category.toLowerCase().includes(categoryFilter.toLowerCase());
      const matchesFrom = !fromDate || transaction.date >= fromDate;
      const matchesTo = !toDate || transaction.date <= toDate;
      return matchesType && matchesCategory && matchesFrom && matchesTo;
    });
  }, [transactions, typeFilter, categoryFilter, fromDate, toDate]);

  const handleDelete = (id) => {
    Alert.alert('Delete entry?', 'This removes the transaction from local storage.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteTransaction(id) },
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F1EA' }} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <Text style={{ fontSize: 26, fontWeight: '900', color: '#241C12', marginBottom: 6 }}>Transaction history</Text>
      <Text style={{ color: '#665948', marginBottom: 16 }}>Filter by type, category, or date range. Edit and delete entries in place.</Text>

      <Card style={{ marginBottom: 16 }}>
        <SectionTitle title="Filters" subtitle="Narrow the list to what you need" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          {['all', 'income', 'expense', 'savings', 'debt'].map((option) => (
            <PrimaryButton
              key={option}
              title={option}
              variant={typeFilter === option ? 'solid' : 'outline'}
              onPress={() => setTypeFilter(option)}
              style={{ minWidth: 92, marginBottom: 8 }}
            />
          ))}
        </View>
        <Field label="Category contains" value={categoryFilter} onChangeText={setCategoryFilter} placeholder="Groceries" style={{ marginBottom: 12 }} />
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Field label="From" value={fromDate} onChangeText={setFromDate} placeholder="YYYY-MM-DD" style={{ flex: 1, marginBottom: 12 }} />
          <Field label="To" value={toDate} onChangeText={setToDate} placeholder="YYYY-MM-DD" style={{ flex: 1, marginBottom: 12 }} />
        </View>
      </Card>

      <SectionTitle title="Entries" subtitle={`${filteredTransactions.length} matching transactions`} />

      {filteredTransactions.map((transaction) => (
        <Card key={transaction.id} style={{ marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={{ fontWeight: '800', fontSize: 16, color: '#241C12' }}>{transaction.category}</Text>
              <Text style={{ color: '#6C6050' }}>
                {transaction.type} · {transaction.date}
              </Text>
            </View>
            <Text style={{ fontWeight: '900', color: transaction.type === 'expense' ? '#D96C3A' : '#1F5C4E' }}>
              {formatCurrency(transaction.amount)}
            </Text>
          </View>
          {transaction.notes ? <Text style={{ color: '#665948', marginBottom: 12 }}>{transaction.notes}</Text> : null}
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Pressable onPress={() => navigation.navigate('Add Transaction', { transactionId: transaction.id })} style={{ flex: 1 }}>
              <View style={{ borderWidth: 1, borderColor: '#1F5C4E', borderRadius: 14, paddingVertical: 12, alignItems: 'center' }}>
                <Text style={{ color: '#1F5C4E', fontWeight: '700' }}>Edit</Text>
              </View>
            </Pressable>
            <Pressable onPress={() => handleDelete(transaction.id)} style={{ flex: 1 }}>
              <View style={{ borderWidth: 1, borderColor: '#B84D3A', borderRadius: 14, paddingVertical: 12, alignItems: 'center' }}>
                <Text style={{ color: '#B84D3A', fontWeight: '700' }}>Delete</Text>
              </View>
            </Pressable>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}