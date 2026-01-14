import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { Users } from './users.entity';

@Module({
  providers: [UsersService,
       {
      provide: 'USERS_REPOSITORY',
      useValue: Users,
    }
  ],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
