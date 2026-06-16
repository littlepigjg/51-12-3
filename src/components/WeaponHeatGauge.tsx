import type { WeaponHeatState } from '../types/game';
import { getHeatPercent } from '../utils/weaponHeat';

interface WeaponHeatGaugeProps {
  heat: WeaponHeatState;
}

export default function WeaponHeatGauge({ heat }: WeaponHeatGaugeProps) {
  const heatPercent = getHeatPercent(heat);
  const heatColor = heat.overheated
    ? 'from-red-600 to-red-400'
    : heatPercent > 80
    ? 'from-orange-600 to-orange-400'
    : heatPercent > 50
    ? 'from-yellow-500 to-yellow-300'
    : 'from-cyan-500 to-cyan-300';

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-48">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
            武器温度
          </span>
          <span className="text-xs font-mono text-slate-400">
            {Math.round(heat.temperature)} / {heat.maxTemperature}
          </span>
        </div>
        <div className="h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-600">
          <div
            className={`h-full bg-gradient-to-r ${heatColor} transition-all duration-100 rounded-full ${heat.overheated ? 'animate-pulse' : ''}`}
            style={{ width: `${heatPercent}%` }}
          />
        </div>
      </div>
      {heat.overheated && (
        <div className="px-3 py-1 bg-red-900/90 border border-red-500 rounded-lg animate-pulse">
          <span className="text-xs font-bold text-red-300">
            {heat.overheatCooldown > 0 ? (
              <>⚠️ 武器过热！冷却中 {heat.overheatCooldown.toFixed(1)}s</>
            ) : (
              <>⚠️ 散热中... 剩余 {Math.round(heat.temperature)}°</>
            )}
          </span>
        </div>
      )}
      {!heat.overheated && heatPercent > 80 && (
        <div className="px-3 py-1 bg-orange-900/80 border border-orange-500/60 rounded-lg">
          <span className="text-xs font-bold text-orange-300">
            ⚠️ 接近过热！
          </span>
        </div>
      )}
    </div>
  );
}
