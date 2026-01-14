import { Injectable, Inject } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';
import { Users } from './users.entity';
import { hashPassword } from 'src/auth/bcrypt';

// export type User = any;

@Injectable()
export class UsersService {
  
  constructor(@Inject('USERS_REPOSITORY') private users: typeof Users) {}

  async createUser(userData: any): Promise<Users> {
    userData.password = await hashPassword(userData.password);
    return this.users.create<Users>(userData);
  }

  async findAll(): Promise<Users[]>{
        return this.users.findAll<Users>()
    }

  async findRole(role?: 'admin' | 'user' ) {
    if (role) {
      const roleArray = this.users.findAll<Users>({ where: { role } })
      if ((await roleArray).length === 0)
        throw new NotFoundException('user role not found');
      return roleArray
    }
  }

  async findByName(name: string): Promise<Users | null> {
    return this.users.findOne<Users>({ where: { name } });
  }

  async findById(id: number) {
    const user = await this.users.findByPk(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateUser(id: number, updateUserDto: UpdateUserDto) {
    const updateduser = await this.users.findByPk(id);
    if (!updateduser) {
      throw new NotFoundException('User not found');
    }
    return await updateduser.update(updateUserDto);
  }

  async deleteUser(id: number) {
    const removedUser = await this.users.findByPk(id);
    if (!removedUser) {
      throw new NotFoundException('User not found');
    }
    console.log(removedUser);

    await removedUser.destroy();
    return { message: `User ${removedUser.name} deleted successfully` };
  }
}
