import { Sequelize } from 'sequelize-typescript';
import { Users } from 'src/users/users.entity';
import { Shifts } from 'src/shifts/shifts.entity';
import { Assignments } from 'src/assignments/assignments.entity';

export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async () => {
      const sequelize = new Sequelize({
        dialect: 'mysql',
        host: 'localhost',
        port: 3306,
        username: 'root',
        password: '123456',
        database: 'mydb',
      });
      sequelize.addModels([Users, Shifts, Assignments]);
      await sequelize.sync();
      return sequelize;
    },
  },
];
