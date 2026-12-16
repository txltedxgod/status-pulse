import React from 'react';

interface UptimeBarProps {
  uptimePercentage: number;
  days?: number;
  history?: ('operational' | 'degraded' | 'outage')[];
  lang?: 'en' | 'uk';
}

export const UptimeBar: React.FC<UptimeBarProps> = ({
  uptimePercentage,
  days = 60,
  history,
  lang = 'en',
}) => {
  const bars = Array.from({ length: days }).map((_, i) => {
    const state = history?.[i] ?? 'operational';
    if (state === 'outage') return { cls: 'bg-rose-500', label: lang === 'uk' ? 'Збій' : 'Outage' };
    if (state === 'degraded') return { cls: 'bg-amber-400', label: lang === 'uk' ? 'Деградація' : 'Degraded' };
    return { cls: 'bg-emerald-500', label: lang === 'uk' ? 'Працює' : 'Operational' };
  });

  const agoText = lang === 'uk' ? `${days} днів тому` : `${days} days ago`;
  const uptimeText = lang === 'uk' ? `${uptimePercentage}% доступності` : `${uptimePercentage}% uptime`;
  const todayText = lang === 'uk' ? 'Сьогодні' : 'Today';
  const dayWord = lang === 'uk' ? 'День' : 'Day';

  return (
    <div className="space-y-1 mt-3">
      <div className="flex gap-1 h-7 items-center">
        {bars.map((bar, idx) => (
          <div
            key={idx}
            className={`flex-1 h-full rounded-sm ${bar.cls} transition-opacity hover:opacity-75`}
            title={`${dayWord} ${days - idx}: ${bar.label}`}
          />
        ))}
      </div>
      <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400 pt-1">
        <span>{agoText}</span>
        <span className="font-semibold text-emerald-700 dark:text-emerald-400">{uptimeText}</span>
        <span>{todayText}</span>
      </div>
    </div>
  );
};
