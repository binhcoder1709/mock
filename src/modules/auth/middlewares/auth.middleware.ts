import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { UAParser } from 'ua-parser-js';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    const parser = new UAParser(req.headers['user-agent']);
    const result = parser.getResult();
    const ip = (req.headers['x-forwarded-for'] ||
      req.socket.remoteAddress) as string;

    req.agent = {
      browser: result.browser.name || '',
      browserVersion: result.browser.version || '',
      deviceType: result.device.type || '',
      deviceModel: result.device.model || '',
      os: result.os.name || '',
      osVersion: result.os.version || '',
      ua: result.ua || '',
      ip: ip,
    };

    next();
  }
}
