import { supabase } from '../config/supabase.js';
import { logger } from '../config/logger.js';
import { AppError } from '../middleware/errorHandler.js';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const logMeal = async (req, res, next) => {
  try {
    const { meal_name, protein_g, calories, carbs_g, fat_g, meal_type, date, notes, indian_meal_flag } = req.body;
    const userId = req.user.id;

    const { data, error } = await supabase
      .from('meals')
      .insert({
        user_id: userId,
        meal_name,
        protein_g,
        calories,
        carbs_g,
        fat_g,
        meal_type,
        date: date || new Date().toISOString().split('T')[0],
        notes,
        indian_meal_flag
      })
      .select()
      .single();

    if (error) throw error;

    const mealDate = date || new Date().toISOString().split('T')[0];
    const { data: dailyMeals } = await supabase
      .from('meals')
      .select('protein_g, calories')
      .eq('user_id', userId)
      .eq('date', mealDate);

    const totalProtein = dailyMeals.reduce((sum, meal) => sum + parseFloat(meal.protein_g), 0);
    const totalCalories = dailyMeals.reduce((sum, meal) => sum + parseInt(meal.calories), 0);

    await supabase
      .from('daily_stats')
      .upsert({
        user_id: userId,
        date: mealDate,
        total_protein: totalProtein,
        meal_count: dailyMeals.length
      }, { onConflict: 'user_id,date' });

    res.status(201).json({
      success: true,
      message: 'Meal logged successfully',
      data
    });
  } catch (error) {
    logger.error('Log meal error:', error);
    next(error);
  }
};

export const getMeals = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { startDate, endDate, meal_type, limit = 50 } = req.query;

    let query = supabase
      .from('meals')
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
    if (meal_type) {
      query = query.eq('meal_type', meal_type);
    }

    const { data, error } = await query;

    if (error) throw error;

    res.json({
      success: true,
      data
    });
  } catch (error) {
    logger.error('Get meals error:', error);
    next(error);
  }
};

export const getNutritionSummary = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { date } = req.query;
    const queryDate = date || new Date().toISOString().split('T')[0];

    const { data: meals, error } = await supabase
      .from('meals')
      .select('protein_g, calories, carbs_g, fat_g')
      .eq('user_id', userId)
      .eq('date', queryDate);

    if (error) throw error;

    const summary = meals.reduce(
      (acc, meal) => ({
        totalProtein: acc.totalProtein + parseFloat(meal.protein_g || 0),
        totalCalories: acc.totalCalories + parseInt(meal.calories || 0),
        totalCarbs: acc.totalCarbs + parseFloat(meal.carbs_g || 0),
        totalFat: acc.totalFat + parseFloat(meal.fat_g || 0),
        mealCount: acc.mealCount + 1
      }),
      { totalProtein: 0, totalCalories: 0, totalCarbs: 0, totalFat: 0, mealCount: 0 }
    );

    const { data: goal } = await supabase
      .from('user_goals')
      .select('daily_protein_target, daily_calorie_target')
      .eq('user_id', userId)
      .single();

    res.json({
      success: true,
      data: {
        ...summary,
        proteinTarget: goal?.daily_protein_target || 150,
        calorieTarget: goal?.daily_calorie_target || 2000,
        proteinProgress: ((summary.totalProtein / (goal?.daily_protein_target || 150)) * 100).toFixed(1),
        calorieProgress: ((summary.totalCalories / (goal?.daily_calorie_target || 2000)) * 100).toFixed(1)
      }
    });
  } catch (error) {
    logger.error('Get nutrition summary error:', error);
    next(error);
  }
};

export const searchIndianMeals = async (req, res, next) => {
  try {
    const { search, cuisine, region, is_vegetarian, limit = 50 } = req.query;

    let query = supabase
      .from('indian_meals_db')
      .select('*')
      .limit(limit);

    if (search) {
      query = query.ilike('meal_name', `%${search}%`);
    }
    if (cuisine) {
      query = query.eq('cuisine', cuisine);
    }
    if (region) {
      query = query.eq('region', region);
    }
    if (is_vegetarian !== undefined) {
      query = query.eq('is_vegetarian', is_vegetarian === 'true');
    }

    const { data, error } = await query;

    if (error) throw error;

    res.json({
      success: true,
      data
    });
  } catch (error) {
    logger.error('Search indian meals error:', error);
    next(error);
  }
};

export const deleteMeal = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    if (!UUID_PATTERN.test(id)) {
      throw new AppError('Invalid meal id', 400);
    }

    const { error } = await supabase
      .from('meals')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Meal deleted successfully'
    });
  } catch (error) {
    logger.error('Delete meal error:', error);
    next(error);
  }
};
