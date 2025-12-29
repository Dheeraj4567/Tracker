import { supabase } from '../config/supabase.js';
import { logger } from '../config/logger.js';

export const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const today = new Date().toISOString().split('T')[0];

    const [dailyStats, weightLog, goals, meals, workouts] = await Promise.all([
      supabase.from('daily_stats').select('*').eq('user_id', userId).eq('date', today).single(),
      supabase.from('weight_logs').select('weight').eq('user_id', userId).order('date', { ascending: false }).limit(1).single(),
      supabase.from('user_goals').select('*').eq('user_id', userId).single(),
      supabase.from('meals').select('protein_g, calories').eq('user_id', userId).eq('date', today),
      supabase.from('workout_sessions').select('calories_burned, duration').eq('user_id', userId).eq('date', today)
    ]);

    const todayMeals = meals.data || [];
    const todayWorkouts = workouts.data || [];

    const totalProtein = todayMeals.reduce((sum, meal) => sum + parseFloat(meal.protein_g || 0), 0);
    const totalCalories = todayMeals.reduce((sum, meal) => sum + parseInt(meal.calories || 0), 0);
    const totalCaloriesBurned = todayWorkouts.reduce((sum, workout) => sum + parseInt(workout.calories_burned || 0), 0);
    const totalWorkoutTime = todayWorkouts.reduce((sum, workout) => sum + parseInt(workout.duration || 0), 0);

    res.json({
      success: true,
      data: {
        today: {
          steps: dailyStats.data?.total_steps || 0,
          protein: totalProtein,
          calories: totalCalories,
          caloriesBurned: totalCaloriesBurned,
          workoutTime: totalWorkoutTime,
          weight: weightLog.data?.weight || null
        },
        goals: {
          stepsTarget: goals.data?.daily_steps_target || 10000,
          proteinTarget: goals.data?.daily_protein_target || 150,
          calorieTarget: goals.data?.daily_calorie_target || 2000,
          targetWeight: goals.data?.target_weight || null
        },
        progress: {
          steps: ((dailyStats.data?.total_steps || 0) / (goals.data?.daily_steps_target || 10000) * 100).toFixed(1),
          protein: ((totalProtein / (goals.data?.daily_protein_target || 150)) * 100).toFixed(1),
          calories: ((totalCalories / (goals.data?.daily_calorie_target || 2000)) * 100).toFixed(1)
        }
      }
    });
  } catch (error) {
    logger.error('Get dashboard error:', error);
    next(error);
  }
};

export const getWeeklyAnalytics = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const [stats, meals, workouts] = await Promise.all([
      supabase.from('daily_stats').select('*').eq('user_id', userId).gte('date', weekAgo).order('date'),
      supabase.from('meals').select('protein_g, calories, date').eq('user_id', userId).gte('date', weekAgo),
      supabase.from('workout_sessions').select('calories_burned, duration, date').eq('user_id', userId).gte('date', weekAgo)
    ]);

    const dailyData = {};
    
    stats.data?.forEach(stat => {
      dailyData[stat.date] = { steps: stat.total_steps || 0, protein: 0, calories: 0, caloriesBurned: 0, workoutTime: 0 };
    });

    meals.data?.forEach(meal => {
      if (dailyData[meal.date]) {
        dailyData[meal.date].protein += parseFloat(meal.protein_g || 0);
        dailyData[meal.date].calories += parseInt(meal.calories || 0);
      }
    });

    workouts.data?.forEach(workout => {
      if (dailyData[workout.date]) {
        dailyData[workout.date].caloriesBurned += parseInt(workout.calories_burned || 0);
        dailyData[workout.date].workoutTime += parseInt(workout.duration || 0);
      }
    });

    res.json({
      success: true,
      data: dailyData
    });
  } catch (error) {
    logger.error('Get weekly analytics error:', error);
    next(error);
  }
};

export const getMonthlyAnalytics = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const [stats, meals, workouts, weights] = await Promise.all([
      supabase.from('daily_stats').select('*').eq('user_id', userId).gte('date', monthAgo).order('date'),
      supabase.from('meals').select('protein_g, calories, date').eq('user_id', userId).gte('date', monthAgo),
      supabase.from('workout_sessions').select('calories_burned, duration, date').eq('user_id', userId).gte('date', monthAgo),
      supabase.from('weight_logs').select('weight, date').eq('user_id', userId).gte('date', monthAgo).order('date')
    ]);

    const totalSteps = stats.data?.reduce((sum, stat) => sum + (stat.total_steps || 0), 0) || 0;
    const totalProtein = meals.data?.reduce((sum, meal) => sum + parseFloat(meal.protein_g || 0), 0) || 0;
    const totalCalories = meals.data?.reduce((sum, meal) => sum + parseInt(meal.calories || 0), 0) || 0;
    const totalCaloriesBurned = workouts.data?.reduce((sum, workout) => sum + parseInt(workout.calories_burned || 0), 0) || 0;
    const totalWorkoutTime = workouts.data?.reduce((sum, workout) => sum + parseInt(workout.duration || 0), 0) || 0;

    const weightChange = weights.data && weights.data.length >= 2 
      ? (weights.data[weights.data.length - 1].weight - weights.data[0].weight).toFixed(2)
      : 0;

    res.json({
      success: true,
      data: {
        totals: {
          steps: totalSteps,
          protein: totalProtein.toFixed(1),
          calories: totalCalories,
          caloriesBurned: totalCaloriesBurned,
          workoutTime: totalWorkoutTime,
          weightChange
        },
        averages: {
          dailySteps: Math.round(totalSteps / 30),
          dailyProtein: (totalProtein / 30).toFixed(1),
          dailyCalories: Math.round(totalCalories / 30),
          dailyCaloriesBurned: Math.round(totalCaloriesBurned / 30)
        },
        trends: {
          steps: stats.data || [],
          weights: weights.data || []
        }
      }
    });
  } catch (error) {
    logger.error('Get monthly analytics error:', error);
    next(error);
  }
};

export const getProgressAnalytics = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [goals, recentWeight, firstWeight, last7DaysStats] = await Promise.all([
      supabase.from('user_goals').select('*').eq('user_id', userId).single(),
      supabase.from('weight_logs').select('weight, date').eq('user_id', userId).order('date', { ascending: false }).limit(1).single(),
      supabase.from('weight_logs').select('weight, date').eq('user_id', userId).order('date', { ascending: true }).limit(1).single(),
      supabase.from('daily_stats').select('*').eq('user_id', userId).gte('date', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
    ]);

    const totalWeightChange = recentWeight.data && firstWeight.data 
      ? (recentWeight.data.weight - firstWeight.data.weight).toFixed(2)
      : 0;

    const avgStepsLast7Days = last7DaysStats.data?.reduce((sum, stat) => sum + (stat.total_steps || 0), 0) / 7 || 0;

    res.json({
      success: true,
      data: {
        weight: {
          current: recentWeight.data?.weight || null,
          target: goals.data?.target_weight || null,
          totalChange: totalWeightChange,
          weeklyGoal: goals.data?.weekly_weight_goal || null
        },
        steps: {
          avg7Days: Math.round(avgStepsLast7Days),
          target: goals.data?.daily_steps_target || 10000
        },
        goals: goals.data || {}
      }
    });
  } catch (error) {
    logger.error('Get progress analytics error:', error);
    next(error);
  }
};
