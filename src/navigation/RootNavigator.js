import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import DashboardScreen from '../screens/DashboardScreen';
import AddTransactionScreen from '../screens/AddTransactionScreen';
import HistoryScreen from '../screens/HistoryScreen';
import SavingsGoalsScreen from '../screens/SavingsGoalsScreen';
import DebtTrackerScreen from '../screens/DebtTrackerScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1F5C4E',
        tabBarInactiveTintColor: '#8C8C8C',
        tabBarStyle: {
          backgroundColor: '#FCF8F2',
          borderTopColor: '#E7DDCF',
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Dashboard: 'view-dashboard-outline',
            'Add Transaction': 'plus-circle-outline',
            History: 'history',
            'Savings Goals': 'target',
            'Debt Tracker': 'credit-card-clock-outline',
          };
          return <MaterialCommunityIcons name={icons[route.name]} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Add Transaction" component={AddTransactionScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Savings Goals" component={SavingsGoalsScreen} />
      <Tab.Screen name="Debt Tracker" component={DebtTrackerScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={Tabs} />
    </Stack.Navigator>
  );
}