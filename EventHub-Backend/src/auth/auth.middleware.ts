import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor (private readonly jwtService:JwtService){}
  async use(req: any, res: any, next: () => void) {
    const token = req.cookies?.access_token;
     if (!token) {
      throw new UnauthorizedException('Please log in first');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token);

      (req as any).user = payload;

      next();
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
