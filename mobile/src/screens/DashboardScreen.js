import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { analyticsAPI } from '../services/api';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

const DashboardScreen = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState('');

  const fetchDashboard = async () => {
    try {
      const response = await analyticsAPI.getDashboard();
      setDashboard(response.data.data);
    } catch {
      setError('Dashboard unavailable');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchDashboard();
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }


  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Text style={styles.title}>Today's Summary</Text>

      {error ? <Text style={styles.cardSubtitle}>{error}</Text> : null}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Steps</Text>
        <Text style={styles.cardValue}>{dashboard?.today?.steps || 0}</Text>
        <Text style={styles.cardSubtitle}>Goal: {dashboard?.goals?.stepsTarget || 10000}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Protein</Text>
        <Text style={styles.cardValue}>{dashboard?.today?.protein?.toFixed(1) || 0}g</Text>
        <Text style={styles.cardSubtitle}>Goal: {dashboard?.goals?.proteinTarget || 150}g</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Calories</Text>
        <Text style={styles.cardValue}>{dashboard?.today?.calories || 0}</Text>
        <Text style={styles.cardSubtitle}>Goal: {dashboard?.goals?.calorieTarget || 2000}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Calories Burned</Text>
        <Text style={styles.cardValue}>{dashboard?.today?.caloriesBurned || 0}</Text>
        <Text style={styles.cardSubtitle}>Workout Time: {dashboard?.today?.workoutTime || 0} min</Text>
      </View>

      {dashboard?.today?.weight && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Weight</Text>
          <Text style={styles.cardValue}>{dashboard.today.weight} kg</Text>
          {dashboard?.goals?.targetWeight && (
            <Text style={styles.cardSubtitle}>Goal: {dashboard.goals.targetWeight} kg</Text>
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  cardValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  cardSubtitle: {
    fontSize: 14,
    color: colors.textTertiary,
  },
});

export default DashboardScreen;
