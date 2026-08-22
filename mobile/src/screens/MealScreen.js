import React, { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mealAPI } from '../services/api';
import useCollection from '../hooks/useCollection';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { validateMeal } from '../utils/validation';
import { formatCalories, formatProtein } from '../utils/formatters';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

const MealScreen = () => {
  const [form, setForm] = useState({ meal_name: '', protein_g: '', calories: '', carbs_g: '', fat_g: '', meal_type: 'breakfast' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [searching, setSearching] = useState(false);
  const [message, setMessage] = useState('');
  const { data: meals, loading, error, reload } = useCollection(() => mealAPI.getMeals({ limit: 50 }));

  const save = async () => {
    const nextErrors = validateMeal(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSaving(true);
    setMessage('');
    try {
      await mealAPI.log({
        ...form,
        meal_name: form.meal_name.trim(),
        protein_g: Number(form.protein_g),
        calories: Number(form.calories),
        carbs_g: form.carbs_g === '' ? undefined : Number(form.carbs_g),
        fat_g: form.fat_g === '' ? undefined : Number(form.fat_g),
      });
      setMessage('Meal logged');
      await reload();
    } catch (caught) {
      setMessage(caught.response?.data?.message || 'Could not log meal');
    } finally {
      setSaving(false);
    }
  };

  const findMacros = async () => {
    if (!form.meal_name.trim()) {
      setMessage('Enter a meal name first');
      return;
    }
    setSearching(true);
    try {
      const response = await mealAPI.searchIndianMeals({ query: form.meal_name.trim(), limit: 1 });
      const match = response.data.data?.[0];
      if (!match) {
        setMessage('No matching Indian dish found');
        return;
      }
      setForm((current) => ({ ...current, meal_name: match.meal_name, protein_g: String(match.protein_g ?? ''), calories: String(match.calories ?? ''), carbs_g: String(match.carbs_g ?? ''), fat_g: String(match.fat_g ?? '') }));
      setMessage(`Loaded ${match.meal_name}`);
    } catch {
      setMessage('Search unavailable');
    } finally {
      setSearching(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Nutrition intake</Text>
          <Card>
            <Input label="Meal name" value={form.meal_name} onChangeText={(meal_name) => setForm({ ...form, meal_name })} error={errors.meal_name} />
            <Button title={searching ? 'Finding...' : 'Find Indian macros'} variant="outline" onPress={findMacros} loading={searching} disabled={!form.meal_name.trim()} />
            <Input label="Protein (g)" value={form.protein_g} onChangeText={(protein_g) => setForm({ ...form, protein_g })} keyboardType="decimal-pad" error={errors.protein_g} />
            <Input label="Calories" value={form.calories} onChangeText={(calories) => setForm({ ...form, calories })} keyboardType="number-pad" error={errors.calories} />
            <Input label="Carbs (g)" value={form.carbs_g} onChangeText={(carbs_g) => setForm({ ...form, carbs_g })} keyboardType="decimal-pad" error={errors.carbs_g} />
            <Input label="Fat (g)" value={form.fat_g} onChangeText={(fat_g) => setForm({ ...form, fat_g })} keyboardType="decimal-pad" error={errors.fat_g} />
            <Input label="Meal type" value={form.meal_type} onChangeText={(meal_type) => setForm({ ...form, meal_type })} />
            <Button title={saving ? 'Saving...' : 'Log meal'} onPress={save} loading={saving} disabled={loading} />
            {!!message && <Text style={styles.message}>{message}</Text>}
          </Card>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {!loading && !meals.length ? <Text style={styles.empty}>No meals logged yet.</Text> : null}
          <FlatList
            data={meals}
            keyExtractor={(item) => String(item.id)}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Card>
                <Text style={styles.entryTitle}>{item.meal_type || 'meal'}</Text>
                <Text style={styles.entryValue}>{item.meal_name}</Text>
                <Text style={styles.entryNotes}>{formatProtein(item.protein_g)} · {formatCalories(item.calories)}</Text>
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
  message: { marginTop: spacing.sm, color: colors.textSecondary },
  error: { color: colors.error },
  empty: { color: colors.textSecondary, textAlign: 'center' },
  entryTitle: { fontSize: 12, color: colors.textSecondary, textTransform: 'uppercase' },
  entryValue: { fontSize: 20, fontWeight: '700', color: colors.text, marginVertical: 3 },
  entryNotes: { color: colors.textSecondary },
});

export default MealScreen;
