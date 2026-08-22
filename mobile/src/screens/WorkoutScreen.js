import React, { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { workoutAPI } from '../services/api';
import useCollection from '../hooks/useCollection';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { validateWorkout } from '../utils/validation';
import { formatNumber } from '../utils/formatters';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

const WorkoutScreen = () => {
  const [form, setForm] = useState({ exercise_type: 'running', duration: '', intensity: 'moderate', date: '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [estimate, setEstimate] = useState(null);
  const [message, setMessage] = useState('');
  const { data: workouts, loading, error, reload } = useCollection(() => workoutAPI.getWorkouts({ limit: 50 }));

  const save = async () => {
    const nextErrors = validateWorkout(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    setMessage('');
    try {
      await workoutAPI.log({ ...form, duration: Number(form.duration) });
      setMessage('Session saved');
      await reload();
    } catch (caught) {
      setMessage(caught.response?.data?.message || 'Could not save session');
    } finally {
      setSaving(false);
    }
  };

  const preview = async () => {
    const nextErrors = validateWorkout(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    try {
      const response = await workoutAPI.calculateCalories(form);
      setEstimate(response.data.data.calories_burned);
    } catch {
      setMessage('Calorie estimate unavailable');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Workout forge</Text>
          <Card>
            <Input label="Exercise" value={form.exercise_type} onChangeText={(exercise_type) => setForm({ ...form, exercise_type })} />
            <Input label="Duration (minutes)" value={form.duration} onChangeText={(duration) => setForm({ ...form, duration })} keyboardType="number-pad" error={errors.duration} />
            <Input label="Intensity" value={form.intensity} onChangeText={(intensity) => setForm({ ...form, intensity })} />
            <Input label="Date" value={form.date} onChangeText={(date) => setForm({ ...form, date })} placeholder="YYYY-MM-DD" />
            <Button title="Preview calories" variant="outline" onPress={preview} disabled={!form.duration || saving} />
            {estimate != null ? <Text style={styles.estimate}>{formatNumber(estimate)} kcal estimated</Text> : null}
            <Button title={saving ? 'Saving...' : 'Save session'} onPress={save} loading={saving} disabled={loading} />
            {!!message && <Text style={styles.message}>{message}</Text>}
          </Card>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {!loading && !workouts.length ? <Text style={styles.empty}>No sessions yet.</Text> : null}
          <FlatList
            data={workouts}
            keyExtractor={(item) => String(item.id)}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Card>
                <Text style={styles.entryTitle}>{item.exercise_type}</Text>
                <Text style={styles.entryValue}>{item.duration} min</Text>
                <Text style={styles.entryNotes}>{item.calories_burned} kcal burned</Text>
              </Card>
            )}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { padding: spacing.md, gap: spacing.md },
  title: { fontSize: 28, fontWeight: '800', color: colors.text },
  estimate: { marginVertical: spacing.sm, color: colors.primary },
  message: { marginTop: spacing.sm, color: colors.textSecondary },
  error: { color: colors.error },
  empty: { color: colors.textSecondary, textAlign: 'center' },
  entryTitle: { fontSize: 12, color: colors.textSecondary, textTransform: 'uppercase' },
  entryValue: { fontSize: 24, fontWeight: '700', color: colors.text, marginVertical: 3 },
  entryNotes: { color: colors.textSecondary },
});

export default WorkoutScreen;
