import React from 'react';

export interface Incident {
  id: string;
  title: string;
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  createdAt: string;
  updates: { time: string; text: string }[];
}

export const IncidentTimeline: React.FC<{ incidents: Incident[]; lang?: 'en' | 'uk' }> = ({
  incidents,
  lang = 'en',
}) => {
  const emptyText =
    lang === 'uk'
      ? 'За останні 90 днів активних або недавніх інцидентів не зафіксовано.'
      : 'No active or recent incidents reported in the last 90 days.';

  const statusLabels: Record<Incident['status'], string> =
    lang === 'uk'
      ? {
          investigating: 'розслідування',
          identified: 'причину виявлено',
          monitoring: 'моніторинг',
          resolved: 'вирішено',
        }
      : {
          investigating: 'investigating',
          identified: 'identified',
          monitoring: 'monitoring',
          resolved: 'resolved',
        };

  if (incidents.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {incidents.map(inc => (
        <div key={inc.id} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
          <div className="flex justify-between items-start mb-3 gap-2">
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">{inc.title}</h4>
            <span className="text-xs uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
              {statusLabels[inc.status] ?? inc.status}
            </span>
          </div>
          <div className="space-y-2 border-l-2 border-zinc-200 dark:border-zinc-800 pl-4 ml-1">
            {inc.updates.map((up, i) => (
              <div key={i} className="text-xs">
                <span className="text-zinc-500 dark:text-zinc-400 font-mono">{up.time}</span>
                <p className="text-zinc-700 dark:text-zinc-300 mt-0.5">{up.text}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
