import React, { useMemo, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { weightAPI } from '../services/api';
import useCollection from '../hooks/useCollection';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { validateWeightForm as validateWeight } from '../utils/validation';
import { formatWeight } from '../utils/formatters';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

const WeightScreen = () => {
  const [form, setForm] = useState({ weight: '', date: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const { data: logs, loading, error, reload } = useCollection(() => weightAPI.getLogs({ limit: 50 }));

  const trend = useMemo(() => (logs.length < 2 ? Number(logs[0].weight) - Number(logs.at(-1).weight) : null), [logs]);

  const save = async () => {
    const nextErrors = validateWeight(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    setMessage('');
    try {
      await weightAPI.log({
        weight: Number(form.weight),
        date: form.date || undefined,
        notes: form.notes.trim() || undefined,
      });
      setForm({ weight: '', date: '', notes: '' });
      setMessage('Weigh-in saved');
      await reload();
    } catch (caught) {
      setMessage(caught.response?.data?.message || 'Could not save weigh-in');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    try {
      await weightAPI.delete(id);
      setMessage('Entry deleted');
      await reload();
    } catch {
      setMessage('Could not delete entry');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Weight ledger</Text>
          <Card>
            <Input label="Weight (kg)" value={form.weight} onChangeText={(weight) => setForm({ ...form, weight })} error={errors.weight} keyboardType="decimal-pad" />
            <Input label="Date" value={form.date} onChangeText={(date) => setForm({ ...form, date })} placeholder="YYYY-MM-DD" />
            <Input label="Notes" value={form.notes} onChangeText={(notes) => setForm({ ...form, notes })} multiline />
            <Button title={saving ? 'Saving...' : 'Save weigh-in'} onPress={save} loading={saving} disabled={loading} />
            {!!message && <Text style={styles.message}>{message}</Text>}
            {trend != null && <Text style={styles.trend}>Overall trend: {trend > 0 ? '+' : ''}{trend.toFixed(2)} kg</Text>}
          </Card>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {!loading && !logs.length ? <Text style={styles.empty}>No weigh-ins yet.</Text> : null}
          <FlatList
            data={logs}
            keyExtractor={(item) => String(item.id)}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Card>
                <View style={styles.row}>
                  <View style={styles.flex}>
                    <Text style={styles.entryTitle}>{new Date(`${item.date}T00:00:00`).toLocaleDateString()}</Text>
                    <Text style={styles.entryValue}>{formatWeight(item.weight)}</Text>
                  </View>
                  <Button title="Delete" variant="danger" onPress={() => remove(item.id)} accessibilityLabel={`Delete weight entry for ${item.date}`} />
                </View>
                {!!item.notes && <Text style={styles.entryNotes}>{item.notes}</Text>}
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
  message: { color: colors.primary, marginTop: spacing.sm },
  trend: { color: colors.textSecondary, marginTop: spacing.sm },
  error: { color: colors.error },
  empty: { color: colors.textSecondary, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  entryTitle: { fontSize: 12, color: colors.textSecondary, textTransform: 'uppercase' },
  entryValue: { fontSize: 24, fontWeight: '700', color: colors.text, marginVertical: 3 },
  entryNotes: { marginTop: spacing.sm, color: colors.textSecondary },
});

export default WeightScreen;
