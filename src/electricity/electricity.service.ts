
import { Injectable } from '@nestjs/common';

@Injectable()
export class ElectricityService {
  calculate(units: number, type: string) {
    const firstTierUnits = Math.min(units, 150);
    const secondTierUnits = Math.max(0, units - 150);

    const energyCharge =
      firstTierUnits * 3 + secondTierUnits * 4;

    const serviceCharge =
      type === 'residential' ? 40 : 90;

    const total = energyCharge + serviceCharge;

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}
