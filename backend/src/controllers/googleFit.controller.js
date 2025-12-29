import { google } from 'googleapis';
import { supabase } from '../config/supabase.js';
import { logger } from '../config/logger.js';

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

export const getAuthUrl = async (req, res, next) => {
  try {
    const authUrl = oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: ['https://www.googleapis.com/auth/fitness.activity.read'],
      state: req.user.id
    });

    res.json({
      success: true,
      data: { authUrl }
    });
  } catch (error) {
    logger.error('Get auth URL error:', error);
    next(error);
  }
};

export const handleCallback = async (req, res, next) => {
  try {
    const { code, state: userId } = req.query;

    const { tokens } = await oauth2Client.getToken(code);

    await supabase
      .from('google_fit_tokens')
      .upsert({
        user_id: userId,
        access_token: tokens.access_token,
        refresh_token: tokens.refresh_token,
        token_type: tokens.token_type,
        expiry_date: tokens.expiry_date
      }, { onConflict: 'user_id' });

    res.json({
      success: true,
      message: 'Google Fit connected successfully'
    });
  } catch (error) {
    logger.error('Handle callback error:', error);
    next(error);
  }
};

export const syncGoogleFitData = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const { data: tokenData, error } = await supabase
      .from('google_fit_tokens')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error || !tokenData) {
      return res.status(400).json({
        success: false,
        message: 'Google Fit not connected'
      });
    }

    oauth2Client.setCredentials({
      access_token: tokenData.access_token,
      refresh_token: tokenData.refresh_token,
      expiry_date: tokenData.expiry_date
    });

    const fitness = google.fitness({ version: 'v1', auth: oauth2Client });

    const endTime = new Date();
    const startTime = new Date(endTime.getTime() - 24 * 60 * 60 * 1000);

    const response = await fitness.users.dataset.aggregate({
      userId: 'me',
      requestBody: {
        aggregateBy: [{
          dataTypeName: 'com.google.step_count.delta'
        }],
        bucketByTime: { durationMillis: 86400000 },
        startTimeMillis: startTime.getTime(),
        endTimeMillis: endTime.getTime()
      }
    });

    const steps = response.data.bucket?.[0]?.dataset?.[0]?.point?.[0]?.value?.[0]?.intVal || 0;

    await supabase
      .from('daily_stats')
      .upsert({
        user_id: userId,
        date: new Date().toISOString().split('T')[0],
        total_steps: steps
      }, { onConflict: 'user_id,date' });

    res.json({
      success: true,
      message: 'Steps synced successfully',
      data: { steps }
    });
  } catch (error) {
    logger.error('Sync Google Fit data error:', error);
    next(error);
  }
};

export const disconnectGoogleFit = async (req, res, next) => {
  try {
    const userId = req.user.id;

    await supabase
      .from('google_fit_tokens')
      .delete()
      .eq('user_id', userId);

    res.json({
      success: true,
      message: 'Google Fit disconnected successfully'
    });
  } catch (error) {
    logger.error('Disconnect Google Fit error:', error);
    next(error);
  }
};
