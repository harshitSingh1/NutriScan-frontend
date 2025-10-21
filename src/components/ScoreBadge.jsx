// src/components/ScoreBadge.jsx
import { Badge } from './ui/badge';
import { cn } from '../utils/cn';

export function ScoreBadge({ grade, score, size = 'default', animate = false }) {
  const scoreConfig = {
    A: { color: 'bg-score-a border-score-a text-white', label: 'Excellent' },
    B: { color: 'bg-score-b border-score-b text-foreground', label: 'Good' },
    C: { color: 'bg-score-c border-score-c text-white', label: 'Average' },
    D: { color: 'bg-score-d border-score-d text-white', label: 'Below Avg' },
    E: { color: 'bg-score-e border-score-e text-white', label: 'Poor' },
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    default: 'text-sm px-3 py-1',
    lg: 'text-lg px-4 py-2 font-bold',
  };

  const config = scoreConfig[grade] || scoreConfig.A;

  return (
    <Badge
      className={cn(
        'border-2 font-bold',
        config.color,
        sizeClasses[size],
        animate && 'score-badge-enter'
      )}
    >
      {grade} • {score}/100
      <span className="ml-1 text-xs opacity-90">({config.label})</span>
    </Badge>
  );
}