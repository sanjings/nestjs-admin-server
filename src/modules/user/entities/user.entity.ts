import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { UserStatus } from '../constants/status.const';
import { ApiProperty } from '@nestjs/swagger';

@Entity('sys_user')
export class UserEntity {
  @ApiProperty({ description: '用户ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: '用户名' })
  @Column({ unique: true, comment: '用户名' })
  username: string;

  @ApiProperty({ description: '密码' })
  @Column({ comment: '密码' })
  password: string;

  @ApiProperty({ description: '手机号' })
  @Column({ comment: '手机号' })
  phone: string;

  @ApiProperty({ description: '邮箱' })
  @Column({ nullable: true, comment: '邮箱' })
  email: string;

  @ApiProperty({ description: '昵称' })
  @Column({ nullable: true, comment: '昵称' })
  nickname: string;

  @ApiProperty({ description: '用户状态：0-禁用 1-启用', default: UserStatus.ENABLED })
  @Column({ type: 'enum', enum: UserStatus, default: UserStatus.ENABLED, comment: '用户状态：0-禁用 1-启用' })
  status: UserStatus;

  @ApiProperty({ description: '创建时间' })
  @Column({ type: 'datetime', default: () => 'NOW()', comment: '创建时间' })
  createTime: Date;
}
