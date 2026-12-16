import React from 'react';
import { UptimeBar } from './UptimeBar';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  status: 'operational' | 'degraded' | 'outage';
  uptimePercentage: number;
  history?: ('operational' | 'degraded' | 'outage')[];
}

export const ServiceCard: React.FC<{ service: ServiceItem; lang?: 'en' | 'uk' }> = ({
  service,
  lang = 'en',
}) => {
  const labels = {
    en: { operational: 'Operational', degraded: 'Degraded', outage: 'Major Outage' },
    uk: { operational: 'Працює', degraded: 'Деградація', outage: 'Критичний збій' },
  }[lang];

  const getStatusBadge = () => {
    switch (service.status) {
      case 'operational':
        return (
          <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" /> {labels.operational}
          </span>
        );
      case 'degraded':
        return (
          <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
            <AlertTriangle className="w-3.5 h-3.5" /> {labels.degraded}
          </span>
        );
      case 'outage':
        return (
          <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20">
            <XCircle className="w-3.5 h-3.5" /> {labels.outage}
          </span>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
      <div className="flex justify-between items-center gap-3 flex-wrap">
        <div>
          <h3 className="font-semibold text-base text-zinc-900 dark:text-zinc-100">{service.name}</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{service.description}</p>
        </div>
        {getStatusBadge()}
      </div>
      <UptimeBar uptimePercentage={service.uptimePercentage} history={service.history} lang={lang} />
    </div>
  );
};
