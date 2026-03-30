import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsPhoneNumber, IsString } from 'class-validator';
import { UserStatus } from '../constants/status.const';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: '用户名', required: true })
  @IsNotEmpty({ message: '用户名不能为空' })
  @IsString()
  username: string;

  @ApiProperty({ description: '密码', required: true })
  @IsNotEmpty({ message: '密码不能为空' })
  @IsString()
  password: string;

  @ApiProperty({ description: '手机号', required: false })
  @IsOptional()
  @IsPhoneNumber()
  phone: string;

  @ApiProperty({ description: '邮箱', required: false })
  @IsOptional()
  @IsEmail()
  email: string;

  @ApiProperty({ description: '昵称', required: false })
  @IsOptional()
  @IsString()
  nickname: string;

  @ApiProperty({
    description: '用户状态：0-禁用 1-启用',
    required: false,
    enum: UserStatus,
    default: UserStatus.ENABLED
  })
  @IsOptional()
  @IsEnum(UserStatus)
  status?: UserStatus;
}
