import AsyncStorage from '@react-native-async-storage/async-storage';

export async function loadStoredState(key, fallback) {
  const value = await AsyncStorage.getItem(key);
  return value ? JSON.parse(value) : fallback;
}

export async function saveStoredState(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}