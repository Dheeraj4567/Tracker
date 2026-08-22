import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { logger } from './config/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/auth.routes.js';
import weightRoutes from './routes/weight.routes.js';
import mealRoutes from './routes/meal.routes.js';
import workoutRoutes from './routes/workout.routes.js';
import stepRoutes from './routes/step.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';
import googleFitRoutes from './routes/googleFit.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const API_VERSION = process.env.API_VERSION || 'v1';

app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.use(`/api/${API_VERSION}/auth`, authRoutes);
app.use(`/api/${API_VERSION}/weight`, weightRoutes);
app.use(`/api/${API_VERSION}/meals`, mealRoutes);
app.use(`/api/${API_VERSION}/workouts`, workoutRoutes);
app.use(`/api/${API_VERSION}/steps`, stepRoutes);
app.use(`/api/${API_VERSION}/analytics`, analyticsRoutes);
app.use(`/api/${API_VERSION}/google-fit`, googleFitRoutes);

app.use(errorHandler);

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    logger.info('Gym Tracker API server running on port ' + PORT);
    logger.info('Environment: ' + (process.env.NODE_ENV || 'development'));
    logger.info('Health check: http://localhost:' + PORT + '/health');
  });
}

export default app;
