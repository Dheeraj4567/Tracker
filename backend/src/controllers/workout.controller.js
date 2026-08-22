import { supabase } from '../config/supabase.js';
import { logger } from '../config/logger.js';
import { calculateCaloriesBurned } from '../services/calorie.service.js';
import { AppError } from '../middleware/errorHandler.js';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const logWorkout = async (req, res, next) => {
  try {
    const { exercise_type, duration, intensity, date, notes } = req.body;
    const userId = req.user.id;

    const { data: user } = await supabase
      .from('users')
      .select('preferences')
      .eq('id', userId)
      .single();

    const weight = user?.preferences?.weight || 70;
    const calories_burned = calculateCaloriesBurned(exercise_type, duration, weight, intensity);

    const { data, error } = await supabase
      .from('workout_sessions')
      .insert({
        user_id: userId,
        exercise_type,
        duration,
        calories_burned,
        intensity,
        date: date || new Date().toISOString().split('T')[0],
        notes
      })
      .select()
      .single();

    if (error) throw error;

    const workoutDate = date || new Date().toISOString().split('T')[0];
    const { data: dailyWorkouts } = await supabase
      .from('workout_sessions')
      .select('calories_burned')
      .eq('user_id', userId)
      .eq('date', workoutDate);

    const totalCaloriesBurned = dailyWorkouts.reduce((sum, workout) => sum + parseInt(workout.calories_burned), 0);

    await supabase
      .from('daily_stats')
      .upsert({
        user_id: userId,
        date: workoutDate,
        total_calories_burned: totalCaloriesBurned
      }, { onConflict: 'user_id,date' });

    res.status(201).json({
      success: true,
      message: 'Workout logged successfully',
      data
    });
  } catch (error) {
    logger.error('Log workout error:', error);
    next(error);
  }
};

export const getWorkouts = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { startDate, endDate, limit = 50 } = req.query;

    let query = supabase
      .from('workout_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .order('time', { ascending: false })
      .limit(Number(limit));

    if (startDate) {
      query = query.gte('date', startDate);
    }
    if (endDate) {
      query = query.lte('date', endDate);
    }

    const { data, error } = await query;

    if (error) throw error;

    res.json({
      success: true,
      data
    });
  } catch (error) {
    logger.error('Get workouts error:', error);
    next(error);
  }
};

export const calculateCalories = async (req, res, next) => {
  try {
    const { exercise_type, duration, weight, intensity } = req.body;

    const calories = calculateCaloriesBurned(exercise_type, duration, weight, intensity);

    res.json({
      success: true,
      data: {
        exercise_type,
        duration,
        weight,
        intensity,
        calories_burned: calories
      }
    });
  } catch (error) {
    logger.error('Calculate calories error:', error);
    next(error);
  }
};

export const deleteWorkout = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    if (!UUID_PATTERN.test(id)) {
      throw new AppError('Invalid workout id', 400);
    }

    const { error } = await supabase
      .from('workout_sessions')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Workout deleted successfully'
    });
  } catch (error) {
    logger.error('Delete workout error:', error);
    next(error);
  }
};
