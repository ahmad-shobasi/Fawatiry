import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { TokenResponse } from './tokens.dto';

export class SignUpRequest {
  @IsEmail()
  @IsString()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}

export class SignUpResponse {
  email: string;

  sessionInfo: TokenResponse;
}
