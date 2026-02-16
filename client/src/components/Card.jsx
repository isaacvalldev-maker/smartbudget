export default function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 ${
        hover ? 'hover:shadow-lg smooth-transition' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
