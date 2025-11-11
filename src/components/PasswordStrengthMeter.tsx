import { calculatePasswordStrength, getStrengthColor, getStrengthLabel } from '../utils/passwordStrength';

interface PasswordStrengthMeterProps {
  password: string;
}

export default function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  if (!password) return null;

  const result = calculatePasswordStrength(password);
  const color = getStrengthColor(result.strength);
  const label = getStrengthLabel(result.strength);
  const percentage = (result.score / 5) * 100;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-400">Password Strength</span>
        <span style={{ color }} className="font-semibold">
          {label}
        </span>
      </div>

      <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full transition-all duration-300 rounded-full"
          style={{
            width: `${percentage}%`,
            backgroundColor: color
          }}
        />
      </div>

      {result.feedback.length > 0 && (
        <ul className="text-xs text-gray-400 space-y-1">
          {result.feedback.map((item, index) => (
            <li key={index} className="flex items-start">
              <span className="mr-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
