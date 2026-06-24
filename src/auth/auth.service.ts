import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { DatabaseService } from 'src/Database/database.service';
import { SignUpResponse } from './dto/Signup.dto';
import { TokenResponse } from './dto/tokens.dto';
import { LoginResponse } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private config: ConfigService,
    private prisma: DatabaseService,
  ) {}

  async getUsersTable() {
    return await this.prisma.user.findMany();
  }

  async signUp(email: string, password: string): Promise<SignUpResponse> {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw new BadRequestException('Email already in use');

    const hashed = await this.hashPassword(password);

    const refreshTokenId = this.cryptoRandomId();

    const user = await this.prisma.user.create({
      data: { email, password: hashed, refreshTokenId },
    });

    const tokens = await this.getTokens(user.id, refreshTokenId);

    return {
      email: user.email,
      sessionInfo: {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        expirationTime: tokens.expirationTime,
      },
    };
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) return null;

    const match = await bcrypt.compare(password, user.password);
    if (!match) return null;

    return { id: user.id, email: user.email };
  }

  async signIn(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    const match = await bcrypt.compare(password, user?.password);

    if (!user || !match) throw new UnauthorizedException('Invalid credentials.');

    const refreshTokenId = this.cryptoRandomId();

    await this.prisma.user.update({
      where: { id: user.id },
      data: { refreshTokenId },
    });

    const tokens = await this.getTokens(user.id, refreshTokenId);
    return { user: { id: user.id, email: user.email }, tokens };
  }

  async loginWithUser(user: { id: number; email: string }): Promise<LoginResponse> {
    const refreshTokenId = this.cryptoRandomId();

    await this.prisma.user.update({
      where: { id: user.id },
      data: { refreshTokenId },
    });

    const tokens = await this.getTokens(user.id, refreshTokenId);
    return {
      email: user.email,
      sessionInfo: {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        expirationTime: tokens.expirationTime,
      },
    };
  }

  private async getTokens(userId: number, refreshTokenId: string): Promise<TokenResponse> {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { sub: userId, sid: refreshTokenId },
        { secret: this.config.get<string>('jwt.accessSecret'), expiresIn: this.config.get('JWT_EXPIRES_IN') },
      ),

      this.jwtService.signAsync(
        { sub: userId, jti: refreshTokenId },
        { secret: this.config.get<string>('jwt.refreshSecret'), expiresIn: this.config.get('JWT_REFRESH_EXPIRES_IN') },
      ),
    ]);

    // Update the generated refresh Id so the context will create new session.
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenId },
    });

    return { accessToken, refreshToken, expirationTime: this.config.get('JWT_EXPIRES_IN')! };
  }

  async refreshTokens(userId: number, tokenRefreshId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || !user.refreshTokenId) throw new UnauthorizedException();

    if (user.refreshTokenId !== tokenRefreshId) throw new UnauthorizedException();

    const newRefreshId = this.cryptoRandomId();

    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenId: newRefreshId },
    });

    return this.getTokens(userId, newRefreshId);
  }

  async logout(userId: number) {
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenId: null },
    });

    return { ok: true };
  }

  private async hashPassword(password: string) {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  private cryptoRandomId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    const { randomBytes } = require('crypto');
    return randomBytes(16).toString('hex');
  }
}
