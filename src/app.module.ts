import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { AssignmentsModule } from './assignments/assignments.module';
import { ShiftsService } from './shifts/shifts.service';
import { ShiftsModule } from './shifts/shifts.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [AuthModule, UsersModule, AssignmentsModule, ShiftsModule, DatabaseModule],
  controllers: [AppController],
  providers: [AppService, ShiftsService],
})
export class AppModule {}
