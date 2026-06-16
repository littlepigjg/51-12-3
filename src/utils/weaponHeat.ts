import type { WeaponHeatState } from '../types/game';

export const createInitialWeaponHeat = (): WeaponHeatState => ({
  temperature: 0,
  maxTemperature: 100,
  heatPerShot: 8,
  cooldownRate: 25,
  overheated: false,
  overheatCooldown: 0,
  overheatDuration: 5,
});

export const updateWeaponHeat = (
  heat: WeaponHeatState,
  isShooting: boolean,
  dt: number
): WeaponHeatState => {
  const newHeat = { ...heat };

  if (newHeat.overheated) {
    newHeat.temperature = Math.max(0, newHeat.temperature - newHeat.cooldownRate * dt);

    newHeat.overheatCooldown = Math.max(0, newHeat.overheatCooldown - dt);

    if (newHeat.temperature <= 0) {
      newHeat.overheated = false;
      newHeat.overheatCooldown = 0;
    }

    return newHeat;
  }

  if (isShooting) {
    newHeat.temperature = Math.min(
      newHeat.maxTemperature,
      newHeat.temperature + newHeat.heatPerShot
    );

    if (newHeat.temperature >= newHeat.maxTemperature) {
      newHeat.overheated = true;
      newHeat.overheatCooldown = newHeat.overheatDuration;
    }
  } else {
    newHeat.temperature = Math.max(0, newHeat.temperature - newHeat.cooldownRate * dt);
  }

  return newHeat;
};

export const canShoot = (heat: WeaponHeatState): boolean => {
  return !heat.overheated;
};

export const getHeatPercent = (heat: WeaponHeatState): number => {
  return (heat.temperature / heat.maxTemperature) * 100;
};

export const getOverheatProgress = (heat: WeaponHeatState): number => {
  if (!heat.overheated) return 1;
  return 1 - heat.overheatCooldown / heat.overheatDuration;
};
