import { supabase } from '../config/supabase.js';
import { logger } from '../config/logger.js';

export const logWeight = async (req, res, next) => {
  try {
    const { weight, date, notes } = req.body;
    const userId = req.user.id;

    const { data, error } = await supabase
      .from('weight_logs')
      .upsert({
        user_id: userId,
        weight,
        date: date || new Date().toISOString().split('T')[0],
        notes
      }, { onConflict: 'user_id,date' })
      .select()
      .single();

    if (error) throw error;

    await supabase
      .from('daily_stats')
      .upsert({
        user_id: userId,
        date: date || new Date().toISOString().split('T')[0],
        weight
      }, { onConflict: 'user_id,date' });

    res.status(201).json({
      success: true,
      message: 'Weight logged successfully',
      data
    });
  } catch (error) {
    logger.error('Log weight error:', error);
    next(error);
  }
};

export const getWeightLogs = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { startDate, endDate, limit = 30 } = req.query;

    let query = supabase
      .from('weight_logs')
      .select('*')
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
    logger.error('Get weight logs error:', error);
    next(error);
  }
};

export const getWeightAnalytics = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const { data: logs, error } = await supabase
      .from('weight_logs')
      .select('weight, date')
      .eq('user_id', userId)
      .order('date', { ascending: true });

    if (error) throw error;

    const currentWeight = logs[logs.length - 1]?.weight || 0;
    const startWeight = logs[0]?.weight || 0;
    const weightChange = currentWeight - startWeight;
    const averageWeight = logs.reduce((sum, log) => sum + parseFloat(log.weight), 0) / logs.length;

    const { data: goal } = await supabase
      .from('user_goals')
      .select('target_weight, weekly_weight_goal')
      .eq('user_id', userId)
      .single();

    res.json({
      success: true,
      data: {
        currentWeight,
        startWeight,
        weightChange,
        averageWeight: averageWeight.toFixed(2),
        targetWeight: goal?.target_weight,
        weeklyGoal: goal?.weekly_weight_goal,
        logs
      }
    });
  } catch (error) {
    logger.error('Get weight analytics error:', error);
    next(error);
  }
};

export const deleteWeightLog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const { error } = await supabase
      .from('weight_logs')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw error;

    res.json({
      success: true,
      message: 'Weight log deleted successfully'
    });
  } catch (error) {
    logger.error('Delete weight log error:', error);
    next(error);
  }
};
