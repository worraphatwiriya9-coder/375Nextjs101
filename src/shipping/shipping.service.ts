
import { Injectable } from '@nestjs/common';

@Injectable()
export class ShippingService {
  calculate(weight: number, zone: string) {
    // คำนวณค่าขนส่งพื้นฐาน
    const baseFee =
      weight <= 1 ? 50 : 50 + Math.ceil(weight - 1) * 18;

    // คำนวณค่าพื้นที่
    const zoneFee =
      zone === 'bangkok' ? 0 :
      zone === 'north' ? 10 : 25;

    // รวมค่าจัดส่ง
    const total = baseFee + zoneFee;

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}
