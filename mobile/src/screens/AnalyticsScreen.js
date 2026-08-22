import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { analyticsAPI } from '../services/api';
import Button from '../components/Button';
import Card from '../components/Card';
import { formatNumber } from '../utils/formatters';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

const ranges = [
  { id: 'weekly', label: 'Weekly', request: analyticsAPI.getWeekly },
  { id: 'monthly', label: 'Monthly', request: analyticsAPI.getMonthly },
];

const AnalyticsScreen = () => {
  const [range, setRange] = useState('weekly');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async (nextRange) => {
    const selected = ranges.find((item) => item.id === nextRange);
    setLoading(true);
    setError('');
    try {
      const response = await selected.request();
      setData(response.data.data);
    } catch {
      setError('Analytics unavailable');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Performance trends</Text>
        <View style={styles.tabs}>
          {ranges.map((item) => (
            <View key={item.id} style={styles.tab}>
              <Button
                title={item.label}
                variant={range === item.id ? 'primary' : 'outline'}
                disabled={loading}
                onPress={() => {
                  setRange(item.id);
                  load(item.id);
                }}
              />
            </View>
          ))}
        </View>
        {error ? <Card><Text style={styles.error}>{error}</Text></Card> : null}
        {!loading && !data && !error ? (
          <Card><Text style={styles.empty}>Choose a range to inspect training and nutrition.</Text></Card>
        ) : null}
        {loading ? <Card><Text style={styles.empty}>Loading analytics...</Text></Card> : null}
        {data && !loading ? (
          <>
            <Card title="Steps" value={formatNumber(Object.values(data).reduce((sum, day) => sum + (day.steps || 0), 0))} />
            <Card title="Calories" value={formatNumber(Object.values(data).reduce((sum, day) => sum + (day.calories || 0), 0))} />
            <Card title="Calories burned" value={formatNumber(Object.values(data).reduce((sum, day) => sum + (day.caloriesBurned || 0), 0))} />
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, gap: spacing.md },
  title: { fontSize: 28, fontWeight: '800', color: colors.text },
  tabs: { flexDirection: 'row', gap: spacing.sm },
  tab: { flex: 1 },
  error: { color: colors.error },
  empty: { color: colors.textSecondary },
});

export default AnalyticsScreen;
