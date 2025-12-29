const Card = ({ title, value, subtitle, color = 'text-primary', progress, children, className = '' }) => {
  return (
    <div className={`bg-white rounded-lg shadow p-6 ${className}`}>
      {title && <h3 className="text-sm font-medium text-gray-500 mb-2">{title}</h3>}
      {value !== undefined && (
        <p className={`text-3xl font-bold mb-1 ${color}`}>{value}</p>
      )}
      {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
      {progress !== undefined && (
        <div className="mt-4 bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
