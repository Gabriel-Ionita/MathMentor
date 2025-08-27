import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import Colors from '../theme/colors';

const GRADES = [
  { id: 'g1-2', label: 'Grades 1-2' },
  { id: 'g3-4', label: 'Grades 3-4' },
  { id: 'g5-6', label: 'Grades 5-6' },
  { id: 'g7-8', label: 'Grades 7-8' },
  { id: 'g9-10', label: 'Grades 9-10' },
  { id: 'g11-12', label: 'Grades 11-12' },
];

export default function GradeSelectScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose a grade band</Text>
      <FlatList
        data={GRADES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Topics', { gradeBand: item.id, title: item.label })}
          >
            <Text style={styles.itemText}>{item.label}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: Colors.background },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12, color: Colors.secondary },
  item: {
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: Colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  itemText: { fontSize: 16, color: Colors.textPrimary },
});
