import { Injectable } from '@nestjs/common';

@Injectable()
export class FineService {
  calculate(days: number, type: string) {
    // หักวันผ่อนผัน 3 วันแรก
    const chargeableDays = Math.max(0, days - 3);

    // อัตราค่าปรับตามประเภทหนังสือ
    const rate =
      type === 'general' ? 5 :
      type === 'reserve' ? 20 : 50;

    // คำนวณค่าปรับ แต่ไม่เกิน 500 บาท
    const total = Math.min(500, chargeableDays * rate);

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}
