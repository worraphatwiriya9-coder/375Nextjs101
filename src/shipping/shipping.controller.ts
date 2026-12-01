
import {
  BadRequestException,
  Controller,
  Get,
  Query,
} from '@nestjs/common';

import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(
    private readonly shippingService: ShippingService,
  ) {}

  @Get()
  calculate(
    @Query('weight') weight?: string,
    @Query('zone') zone?: string,
  ) {
    const num = Number(weight);

    // ตรวจสอบน้ำหนัก
    if (
      weight === undefined ||
      weight.trim() === '' ||
      !Number.isFinite(num) ||
      num <= 0
    ) {
      throw new BadRequestException(
        'weight ต้องเป็นตัวเลขมากกว่า 0',
      );
    }

    // ตรวจสอบพื้นที่
    if (
      zone === undefined ||
      !['bangkok', 'north', 'south'].includes(zone)
    ) {
      throw new BadRequestException(
        'zone ต้องเป็น bangkok, north หรือ south',
      );
    }

    // ส่งข้อมูลไปคำนวณใน Service
    return this.shippingService.calculate(num, zone);
  }
}
