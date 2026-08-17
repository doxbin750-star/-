import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function App() {
  const [birthDate, setBirthDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      let nextBirthday = new Date(now.getFullYear(), birthDate.getMonth(), birthDate.getDate());

      if (nextBirthday < now) {
        nextBirthday.setFullYear(now.getFullYear() + 1);
      }

      const difference = nextBirthday - now;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft(`${days}дн. ${hours}ч. ${minutes}мин. ${seconds}сек.`);
    }, 1000);

    return () => clearInterval(timer);
  }, [birthDate]);

  const onChange = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    if (selectedDate) {
      setBirthDate(selectedDate);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мой Таймер 🎉</Text>
      
      <TouchableOpacity style={styles.button} onPress={() => setShowPicker(true)}>
        <Text style={styles.buttonText}>Указать дату рождения</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={birthDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onChange}
        />
      )}

      {Platform.OS === 'ios' && showPicker && (
        <TouchableOpacity style={styles.doneButton} onPress={() => setShowPicker(false)}>
          <Text style={styles.doneButtonText}>Готово</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.subtitle}>
        Дата: {birthDate.toLocaleDateString('ru-RU')}
      </Text>

      <View style={styles.timerContainer}>
        <Text style={styles.timerLabel}>До дня рождения осталось:</Text>
        <Text style={styles.timerText}>{timeLeft || 'Считаю...'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#ffffff',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  doneButton: {
    backgroundColor: '#34C759',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 10,
  },
  doneButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 16,
    marginVertical: 15,
    color: '#a1a1aa',
  },
  timerContainer: {
    backgroundColor: '#1e1e24',
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#2a2a32',
  },
  timerLabel: {
    fontSize: 14,
    color: '#a1a1aa',
    marginBottom: 10,
  },
  timerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF2D55',
    letterSpacing: 0.5,
  },
});
