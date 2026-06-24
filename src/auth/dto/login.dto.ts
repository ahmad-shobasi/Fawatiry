import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { TokenResponse } from './tokens.dto';

export class LoginRequest {
  @IsEmail()
  @IsString()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}

export class LoginResponse {
  email: string;

  sessionInfo: TokenResponse;
}
