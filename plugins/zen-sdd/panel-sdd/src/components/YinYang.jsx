export default function YinYang({ size = 28, className = '' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="50" fill="#8b5cf6" />
      <path
        d="M50,0 A50,50 0 0,0 50,100 A25,25 0 0,0 50,50 A25,25 0 0,1 50,0 Z"
        fill="#08080d"
      />
      <circle cx="50" cy="25" r="6.5" fill="#8b5cf6" />
      <circle cx="50" cy="75" r="6.5" fill="#08080d" />
    </svg>
  );
}
