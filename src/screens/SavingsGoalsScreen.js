import React, { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

import Card from '../components/Card';
import Field from '../components/Field';
import PrimaryButton from '../components/PrimaryButton';
import ProgressBar from '../components/ProgressBar';
import SectionTitle from '../components/SectionTitle';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency, getGoalProgress } from '../utils/calculations';

export default function SavingsGoalsScreen() {
  const { goals, addGoal, addTransaction } = useFinance();
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [selectedGoalId, setSelectedGoalId] = useState(goals[0]?.id || '');
  const [contribution, setContribution] = useState('');

  const handleAddGoal = () => {
    if (!name || !Number(targetAmount)) {
      Alert.alert('Missing details', 'Provide a name and target amount.');
      return;
    }
    addGoal({ name, targetAmount: Number(targetAmount), savedAmount: 0, deadline });
    setName('');
    setTargetAmount('');
    setDeadline('');
  };

  const handleAddContribution = () => {
    const amount = Number(contribution);
    if (!selectedGoalId || !amount) {
      Alert.alert('Missing details', 'Choose a goal and enter a valid contribution.');
      return;
    }

    const goal = goals.find((item) => item.id === selectedGoalId);
    addTransaction({
      type: 'savings',
      amount,
      category: goal?.name || 'Savings Goal',
      date: new Date().toISOString().slice(0, 10),
      notes: `Contribution toward ${goal?.name || 'goal'}`,
      goalId: selectedGoalId,
    });
    setContribution('');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F1EA' }} contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
      <Text style={{ fontSize: 26, fontWeight: '900', color: '#241C12', marginBottom: 6 }}>Savings goals</Text>
      <Text style={{ color: '#665948', marginBottom: 16 }}>Create multiple targets and log contributions against each one.</Text>

      <Card style={{ marginBottom: 16 }}>
        <SectionTitle title="Add goal" subtitle="Create a new savings target" />
        <Field label="Goal name" value={name} onChangeText={setName} placeholder="Emergency Fund" style={{ marginBottom: 12 }} />
        <Field label="Target amount" value={targetAmount} onChangeText={setTargetAmount} keyboardType="numeric" placeholder="5000" style={{ marginBottom: 12 }} />
        <Field label="Deadline" value={deadline} onChangeText={setDeadline} placeholder="YYYY-MM-DD" style={{ marginBottom: 12 }} />
        <PrimaryButton title="Add goal" onPress={handleAddGoal} />
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <SectionTitle title="Log contribution" subtitle="Apply money to an existing goal" />
        <Field label="Goal id" value={selectedGoalId} onChangeText={setSelectedGoalId} placeholder={goals[0]?.id || 'goal id'} style={{ marginBottom: 12 }} />
        <Field label="Contribution amount" value={contribution} onChangeText={setContribution} keyboardType="numeric" placeholder="250" style={{ marginBottom: 12 }} />
        <PrimaryButton title="Log contribution" onPress={handleAddContribution} />
      </Card>

      <SectionTitle title="Progress" subtitle="Each goal with its own target and timeline" />
      {goals.map((goal) => (
        <Card key={goal.id} style={{ marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
            <Text style={{ fontWeight: '800', color: '#241C12' }}>{goal.name}</Text>
            <Text style={{ color: '#6C6050' }}>{formatCurrency(goal.savedAmount)} / {formatCurrency(goal.targetAmount)}</Text>
          </View>
          <ProgressBar progress={getGoalProgress(goal)} color="#3B7DD8" />
          <Text style={{ marginTop: 8, color: '#665948' }}>Deadline: {goal.deadline || 'Not set'}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}