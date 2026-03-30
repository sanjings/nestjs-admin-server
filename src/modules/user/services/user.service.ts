import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UserStatus } from '../constants/status.const';
import { isEmpty } from 'lodash-es';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>
  ) {}

  findAll() {
    return this.userRepository.find();
  }

  async findUserById(id: number) {
    const user = await this.userRepository.findOneBy({ id });
    if (isEmpty(user)) throw new BadRequestException(`用户不存在`);
    return user;
  }

  async findUserByUserName(username: string) {
    const user = await this.userRepository.findOne({ where: { username, status: UserStatus.ENABLED } });
    if (isEmpty(user)) throw new BadRequestException('找不到该用户');
    return user;
  }

  async create(createUserDto: CreateUserDto) {
    // 加密密码
    const salt = await bcrypt.genSalt();
    createUserDto.password = await bcrypt.hash(createUserDto.password, salt);

    return this.userRepository.save(createUserDto);
  }

  // update(id: number, updateUserDto: UpdateUserDto) {
  //   return this.userRepository.update(id, updateUserDto);
  // }

  // remove(id: number) {
  //   return this.userRepository.delete(id);
  // }
}
