import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import Colors from '../theme/colors';
import { SAMPLE_PROBLEMS } from '../content/mathTopics';
import { useProgress } from '../context/ProgressContext';

export default function ProblemScreen({ route }) {
  const { topicId, topicName, customProblem } = route.params ?? {};
  const problems = SAMPLE_PROBLEMS[topicId] ?? [];
  const problem = customProblem ?? problems[0];
  const [stepIndex, setStepIndex] = useState(0);
  const [counted, setCounted] = useState(false); // avoid double increments per completion
  const [answerInput, setAnswerInput] = useState('');
  const [feedback, setFeedback] = useState('');
  const { markSolved, getSolvedCount } = useProgress();

  if (!problem) {
    return (
      <View style={styles.container}> 
        <Text>No problems available for this topic yet.</Text>
      </View>
    );
  }

  const steps = Array.isArray(problem.steps) ? problem.steps : [];

  const showNextHint = () => {
    if (stepIndex < steps.length) {
      const next = stepIndex + 1;
      setStepIndex(next);
    }
  };

  const normalizeNumber = (val) => {
    if (val == null) return null;
    const cleaned = String(val).replace(/\s+/g, '');
    if (cleaned === '') return null;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : null;
  };

  const submitAnswer = () => {
    setFeedback('');
    // If a numeric/text answer is defined, validate it; else accept any non-empty explanation
    if (typeof problem.answer !== 'undefined') {
      const expected = problem.answer;
      const userNum = normalizeNumber(answerInput);
      if (typeof expected === 'number') {
        if (userNum === null) {
          setFeedback('Please enter a number.');
          return;
        }
        if (Math.abs(userNum - expected) < 1e-9) {
          setFeedback('Correct! Great job.');
          if (!counted) {
            markSolved(topicId);
            setCounted(true);
          }
        } else {
          setFeedback('Not yet. Review the concept and hints, then try again.');
        }
      } else {
        // simple string compare fallback
        const u = String(answerInput).trim().toLowerCase();
        const e = String(expected).trim().toLowerCase();
        if (u && u === e) {
          setFeedback('Correct!');
          if (!counted) {
            markSolved(topicId);
            setCounted(true);
          }
        } else {
          setFeedback('Not yet. Re-check the concept and hints.');
        }
      }
    } else {
      // open-ended: require some explanation, then allow marking as completed
      if (!answerInput.trim()) {
        setFeedback('Write a short explanation before submitting.');
        return;
      }
      setFeedback('Nice explanation!');
      if (!counted) {
        markSolved(topicId);
        setCounted(true);
      }
    }
  };

  const resetProblem = () => {
    setStepIndex(0);
    setCounted(false);
    setAnswerInput('');
    setFeedback('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.topic}>{topicName}</Text>
      <Text style={styles.progress}>Solved in this topic: {getSolvedCount(topicId)}</Text>
      <Text style={styles.prompt}>{problem.prompt}</Text>

      {problem.concept ? (
        <View style={styles.conceptBox}>
          <Text style={styles.conceptTitle}>Concept / Formula</Text>
          <Text style={styles.conceptText}>{problem.concept}</Text>
        </View>
      ) : null}

      <View style={styles.hintsBox}>
        <Text style={styles.hintsTitle}>Hints</Text>
        {steps.slice(0, stepIndex).map((s, i) => (
          <Text key={i} style={styles.hint}>• {s}</Text>
        ))}
        {stepIndex >= steps.length && steps.length > 0 && (
          <Text style={styles.finalCheck}>Final Check: {problem.finalCheck}</Text>
        )}
      </View>

      <View style={styles.answerRow}>
        <TextInput
          style={styles.input}
          placeholder={typeof problem.answer === 'number' ? 'Enter your answer' : 'Explain your reasoning'}
          keyboardType={typeof problem.answer === 'number' ? 'numeric' : 'default'}
          value={answerInput}
          onChangeText={setAnswerInput}
        />
        <TouchableOpacity style={styles.btnPrimary} onPress={submitAnswer}>
          <Text style={styles.btnText}>Submit</Text>
        </TouchableOpacity>
      </View>
      {!!feedback && <Text style={styles.feedback}>{feedback}</Text>}

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.btnTertiary} onPress={showNextHint}>
          <Text style={styles.btnTertiaryText}>Show next hint</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnSecondary} onPress={resetProblem}>
          <Text style={styles.btnText}>New try</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: Colors.background },
  topic: { fontSize: 18, fontWeight: '700', marginBottom: 8, color: Colors.secondary },
  progress: { marginBottom: 8, color: Colors.textSecondary },
  prompt: { fontSize: 16, marginBottom: 16, color: Colors.textPrimary },
  conceptBox: { backgroundColor: '#eef2ff', borderWidth: 1, borderColor: Colors.border, padding: 12, borderRadius: 10, marginBottom: 12 },
  conceptTitle: { fontWeight: '700', marginBottom: 6, color: Colors.secondary },
  conceptText: { color: Colors.textPrimary },
  hintsBox: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, padding: 12, borderRadius: 10, marginBottom: 16 },
  hintsTitle: { fontWeight: '700', marginBottom: 8, color: Colors.secondary },
  hint: { marginBottom: 6, color: Colors.textPrimary },
  finalCheck: { marginTop: 8, fontStyle: 'italic', color: Colors.textSecondary },
  answerRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: Colors.border, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: Colors.surface, color: Colors.textPrimary },
  btnPrimary: { backgroundColor: Colors.primary, padding: 12, borderRadius: 8 },
  btnSecondary: { backgroundColor: Colors.accent1, padding: 12, borderRadius: 8 },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  feedback: { marginBottom: 12, color: Colors.textPrimary },
  actionsRow: { flexDirection: 'row', gap: 8 },
  btnTertiary: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: Colors.border },
  btnTertiaryText: { color: Colors.secondary },
});
