import { useEffect, useState } from 'react';
import { analyticsAPI } from '../services/api';

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await analyticsAPI.getDashboard();
      setDashboard(response.data.data);
    } catch (error) {
      console.error('Failed to fetch dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Today's Summary</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Steps</h3>
          <p className="text-3xl font-bold text-gray-900">{dashboard?.today?.steps || 0}</p>
          <p className="text-sm text-gray-600 mt-1">
            Goal: {dashboard?.goals?.stepsTarget || 10000}
          </p>
          <div className="mt-4 bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full"
              style={{ width: `${Math.min(dashboard?.progress?.steps || 0, 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Protein</h3>
          <p className="text-3xl font-bold text-gray-900">
            {dashboard?.today?.protein?.toFixed(1) || 0}g
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Goal: {dashboard?.goals?.proteinTarget || 150}g
          </p>
          <div className="mt-4 bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: `${Math.min(dashboard?.progress?.protein || 0, 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Calories</h3>
          <p className="text-3xl font-bold text-gray-900">{dashboard?.today?.calories || 0}</p>
          <p className="text-sm text-gray-600 mt-1">
            Goal: {dashboard?.goals?.calorieTarget || 2000}
          </p>
          <div className="mt-4 bg-gray-200 rounded-full h-2">
            <div
              className="bg-yellow-500 h-2 rounded-full"
              style={{ width: `${Math.min(dashboard?.progress?.calories || 0, 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">Calories Burned</h3>
          <p className="text-3xl font-bold text-gray-900">
            {dashboard?.today?.caloriesBurned || 0}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Workout Time: {dashboard?.today?.workoutTime || 0} min
          </p>
        </div>

        {dashboard?.today?.weight && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Weight</h3>
            <p className="text-3xl font-bold text-gray-900">{dashboard.today.weight} kg</p>
            {dashboard?.goals?.targetWeight && (
              <p className="text-sm text-gray-600 mt-1">
                Goal: {dashboard.goals.targetWeight} kg
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
