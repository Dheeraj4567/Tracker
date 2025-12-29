import { supabase } from '../config/supabase.js';
import { logger } from '../config/logger.js';

export const getSteps = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { startDate, endDate, limit = 30 } = req.query;

    let query = supabase
      .from('daily_stats')
      .select('date, total_steps')
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .limit(limit);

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
    logger.error('Get steps error:', error);
    next(error);
  }
};

export const getStepsAnalytics = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const { data: stats, error } = await supabase
      .from('daily_stats')
      .select('total_steps, date')
      .eq('user_id', userId)
      .gte('date', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
      .order('date', { ascending: true });

    if (error) throw error;

    const totalSteps = stats.reduce((sum, stat) => sum + (stat.total_steps || 0), 0);
    const averageSteps = stats.length > 0 ? Math.round(totalSteps / stats.length) : 0;
    const todaySteps = stats[stats.length - 1]?.total_steps || 0;

    const { data: goal } = await supabase
      .from('user_goals')
      .select('daily_steps_target')
      .eq('user_id', userId)
      .single();

    const stepsTarget = goal?.daily_steps_target || 10000;
    const progress = ((todaySteps / stepsTarget) * 100).toFixed(1);

    res.json({
      success: true,
      data: {
        todaySteps,
        averageSteps,
        totalSteps,
        stepsTarget,
        progress,
        last30Days: stats
      }
    });
  } catch (error) {
    logger.error('Get steps analytics error:', error);
    next(error);
  }
};

export const syncSteps = async (req, res, next) => {
  try {
    const { steps, date } = req.body;
    const userId = req.user.id;

    const { data, error } = await supabase
      .from('daily_stats')
      .upsert({
        user_id: userId,
        date: date || new Date().toISOString().split('T')[0],
        total_steps: steps
      }, { onConflict: 'user_id,date' })
      .select()
      .single();

    if (error) throw error;

    res.json({
      success: true,
      message: 'Steps synced successfully',
      data
    });
  } catch (error) {
    logger.error('Sync steps error:', error);
    next(error);
  }
};
