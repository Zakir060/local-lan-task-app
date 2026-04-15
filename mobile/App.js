import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { API_BASE_URL } from './src/config';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`);
      if (!response.ok) throw new Error('Tasks could not be loaded');
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      Alert.alert('Xəta', 'Serverə qoşulmaq alınmadı. IP və Wi‑Fi-ni yoxla.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    const title = newTitle.trim();
    if (!title) return;

    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });

      if (!response.ok) throw new Error('Create failed');
      setNewTitle('');
      await loadTasks();
    } catch (error) {
      Alert.alert('Xəta', 'Task əlavə olunmadı.');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleTask = async (task) => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_done: !task.is_done }),
      });

      if (!response.ok) throw new Error('Update failed');
      await loadTasks();
    } catch (error) {
      Alert.alert('Xəta', 'Task yenilənmədi.');
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Delete failed');
      await loadTasks();
    } catch (error) {
      Alert.alert('Xəta', 'Task silinmədi.');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity style={styles.cardMain} onPress={() => toggleTask(item)}>
        <View style={[styles.checkbox, item.is_done && styles.checkboxDone]} />
        <Text style={[styles.taskTitle, item.is_done && styles.taskTitleDone]}>{item.title}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteTask(item.id)}>
        <Text style={styles.deleteText}>Sil</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.header}>LAN Shared Tasks</Text>
      <Text style={styles.subheader}>Eyni şəbəkədə iki nəfər üçün sadə task app</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={newTitle}
          onChangeText={setNewTitle}
          placeholder="Yeni task yaz..."
          placeholderTextColor="#777"
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask} disabled={submitting}>
          <Text style={styles.addBtnText}>{submitting ? '...' : 'Əlavə et'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.refreshBtn} onPress={loadTasks}>
        <Text style={styles.refreshText}>Yenilə</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          ListEmptyComponent={<Text style={styles.empty}>Hələ task yoxdur.</Text>}
          contentContainerStyle={tasks.length === 0 ? styles.emptyWrap : undefined}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 18,
    paddingHorizontal: 16,
    backgroundColor: '#f5f7fb',
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 6,
  },
  subheader: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  addBtn: {
    backgroundColor: '#111',
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 14,
  },
  addBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  refreshBtn: {
    alignSelf: 'flex-start',
    marginBottom: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#e9edf5',
    borderRadius: 12,
  },
  refreshText: {
    fontWeight: '600',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
  },
  cardMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginRight: 10,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#222',
  },
  checkboxDone: {
    backgroundColor: '#222',
  },
  taskTitle: {
    flexShrink: 1,
    fontSize: 16,
  },
  taskTitleDone: {
    textDecorationLine: 'line-through',
    color: '#777',
  },
  deleteBtn: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  deleteText: {
    color: '#991b1b',
    fontWeight: '600',
  },
  emptyWrap: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    color: '#777',
    fontSize: 16,
  },
});
