import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { LEVELS, DOMAINS, CONCEPTS } from '../content/concepts';
import { generateProblemForConcept } from '../content/generators';

export default function ConceptsScreen({ navigation }) {
  const [levelId, setLevelId] = useState(LEVELS[0].id);
  const [domainId, setDomainId] = useState(DOMAINS[0].id);

  const items = useMemo(() => {
    const byLevel = CONCEPTS[levelId] || {};
    return byLevel[domainId] || [];
  }, [levelId, domainId]);

  const levelName = useMemo(() => LEVELS.find(l => l.id === levelId)?.name || '', [levelId]);
  const domainName = useMemo(() => DOMAINS.find(d => d.id === domainId)?.name || '', [domainId]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Curriculum Concepts</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
        {LEVELS.map((lvl) => (
          <TouchableOpacity
            key={lvl.id}
            onPress={() => setLevelId(lvl.id)}
            style={[styles.chip, levelId === lvl.id && styles.chipActive]}
          >
            <Text style={[styles.chipText, levelId === lvl.id && styles.chipTextActive]}>{lvl.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
        {DOMAINS.map((dom) => (
          <TouchableOpacity
            key={dom.id}
            onPress={() => setDomainId(dom.id)}
            style={[styles.chip, domainId === dom.id && styles.chipActive]}
          >
            <Text style={[styles.chipText, domainId === dom.id && styles.chipTextActive]}>{dom.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={items}
        keyExtractor={(item, idx) => `${levelId}-${domainId}-${idx}`}
        renderItem={({ item, index }) => {
          return (
            <View style={styles.card}>
              <Text style={styles.cardText}>• {item}</Text>
              <TouchableOpacity
                style={styles.practiceBtn}
                onPress={() => {
                  const prob = generateProblemForConcept(levelId, domainId, index);
                  navigation.navigate('Problem', {
                    customProblem: prob,
                    topicId: `${levelId}:${domainId}`,
                    topicName: `${levelName} — ${domainName}`,
                  });
                }}
              >
                <Text style={styles.practiceBtnText}>Practice</Text>
              </TouchableOpacity>
            </View>
          );
        }}
        ListEmptyComponent={<Text style={styles.empty}>No concepts found.</Text>}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  chipsRow: { marginBottom: 12 },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 9999, backgroundColor: '#eef2ff', marginRight: 8, borderWidth: 1, borderColor: '#e5e7eb' },
  chipActive: { backgroundColor: '#2563eb' },
  chipText: { color: '#1f2937', fontWeight: '600' },
  chipTextActive: { color: '#fff' },
  card: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#f9fafb', marginBottom: 10 },
  cardText: { fontSize: 15, color: '#111827' },
  empty: { color: '#6b7280', fontStyle: 'italic' },
});
