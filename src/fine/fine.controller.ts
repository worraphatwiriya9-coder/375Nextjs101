
import {
  BadRequestException,
  Controller,
  Get,
  Query,
} from '@nestjs/common';

import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(
    private readonly fineService: FineService,
  ) {}

  @Get()
  calculate(
    @Query('days') days?: string,
    @Query('type') type?: string,
  ) {
    const num = Number(days);

    // ตรวจสอบจำนวนวัน
    if (
      days === undefined ||
      days.trim() === '' ||
      !Number.isInteger(num) ||
      num < 0
    ) {
      throw new BadRequestException(
        'days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
      );
    }

    // ตรวจสอบประเภทหนังสือ
    if (
      type === undefined ||
      !['general', 'reserve', 'reference'].includes(type)
    ) {
      throw new BadRequestException(
        'type ต้องเป็น general, reserve หรือ reference',
      );
    }

    // ส่งข้อมูลไปคำนวณใน Service
    return this.fineService.calculate(num, type);
  }
}
