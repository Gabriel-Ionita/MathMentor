import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import Colors from '../theme/colors';
import { TOPICS_BY_GRADE } from '../content/mathTopics';
import { generateProblemForConcept } from '../content/generators';

export default function TopicSelectScreen({ route, navigation }) {
  const { gradeBand, title } = route.params ?? {};
  const topics = TOPICS_BY_GRADE[gradeBand] ?? [];

  const handleNavigate = (item) => {
    const id = item.id;
    let custom = null;
    // Map selected topics to an appropriate concept generator
    // g1-3
    if (gradeBand === 'g1-3') {
      if (id === 'add-sub') {
        // Randomly choose between addition within 0-10 and commutativity practice
        const pick = Math.random() < 0.5 ? 1 : 2; // 1: add within 10, 2: commutativity
        custom = generateProblemForConcept('class1', 'numbers', pick);
      } else if (id === 'basic-geom') {
        custom = generateProblemForConcept('class2', 'geometry', 0);
      }
    }
    // g4-6
    if (gradeBand === 'g4-6') {
      if (id === 'multi-div') {
        // Multiplication/Division within 0-100
        custom = generateProblemForConcept('class2', 'numbers', 3);
      } else if (id === 'fractions') {
        custom = generateProblemForConcept('class2', 'numbers', 6);
      }
    }
    // g1-2 (early)
    if (gradeBand === 'g1-2') {
      if (id === 'add-sub') {
        // Use Class II numbers concepts: indices 0..7 map to even/odd, add/sub(≤1000 no carry), mult, properties,
        // division(≤100), proof, 1/4, equivalence 1/2=2/4
        const options = [0,1,2,3,4,5,6,7];
        const pick = options[Math.floor(Math.random() * options.length)];
        custom = generateProblemForConcept('class2', 'numbers', pick);
      } else if (id === 'basic-geom') {
        custom = generateProblemForConcept('class1', 'geometry', 0);
      } else if (id === 'measurements') {
        custom = generateProblemForConcept('class1', 'measurements', 0);
      } else if (id === 'data') {
        custom = generateProblemForConcept('class1', 'data', 0);
      }
    }
    // g3-4
    if (gradeBand === 'g3-4') {
      if (id === 'multi-div') {
        const pick = Math.random() < 0.5 ? 3 : 5; // mult or division
        custom = generateProblemForConcept('class2', 'numbers', pick);
      } else if (id === 'fractions') {
        custom = generateProblemForConcept('class2', 'numbers', 6);
      } else if (id === 'geometry') {
        custom = generateProblemForConcept('class2', 'geometry', 0);
      } else if (id === 'measurements') {
        custom = generateProblemForConcept('class2', 'measurements', 0);
      } else if (id === 'data') {
        custom = generateProblemForConcept('class2', 'data', 0);
      }
    }
    // g5-6
    if (gradeBand === 'g5-6') {
      if (id === 'fractions') {
        custom = generateProblemForConcept('class2', 'numbers', 6);
      } else if (id === 'geometry') {
        custom = generateProblemForConcept('class2', 'geometry', 0);
      } else if (id === 'data') {
        custom = generateProblemForConcept('class2', 'data', 0);
      }
      // ratios falls back to SAMPLE_PROBLEMS ('ratios') which already exists
    }
    // class1 (Class I)
    if (gradeBand === 'class1') {
      if (id === 'class1-numbers') {
        // pick between add within 10, commutativity, add within 31
        const pick = [1, 2, 3][Math.floor(Math.random() * 3)];
        custom = generateProblemForConcept('class1', 'numbers', pick);
      } else if (id === 'class1-geometry') {
        custom = generateProblemForConcept('class1', 'geometry', 0);
      } else if (id === 'class1-measurements') {
        custom = generateProblemForConcept('class1', 'measurements', 0);
      } else if (id === 'class1-data') {
        custom = generateProblemForConcept('class1', 'data', 0);
      }
    }
    // class2 (Class II)
    if (gradeBand === 'class2') {
      if (id === 'class2-numbers') {
        // choose among add within 31, mult within 100, division within 100, fractions
        const options = [2, 3, 5, 6];
        const pick = options[Math.floor(Math.random() * options.length)];
        custom = generateProblemForConcept('class2', 'numbers', pick);
      } else if (id === 'class2-geometry') {
        custom = generateProblemForConcept('class2', 'geometry', 0);
      } else if (id === 'class2-measurements') {
        custom = generateProblemForConcept('class2', 'measurements', 0);
      } else if (id === 'class2-data') {
        custom = generateProblemForConcept('class2', 'data', 0);
      }
    }
    // For other topics (g7-12), fall back to SAMPLE_PROBLEMS already defined

    if (custom) {
      navigation.navigate('Problem', {
        topicId: id,
        topicName: item.name,
        customProblem: custom,
      });
    } else {
      navigation.navigate('Problem', { topicId: id, topicName: item.name });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Topics for {title}</Text>
      <FlatList
        data={topics}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleNavigate(item)}
          >
            <Text style={styles.itemText}>{item.name}</Text>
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
