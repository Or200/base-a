import { Table, Column, Model, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Users } from 'src/users/users.entity';
import { Shifts } from 'src/shifts/shifts.entity';

@Table
export class Assignments extends Model {
  @ForeignKey(() => Users)
  @Column
  userId: number;
  
  @ForeignKey(() => Shifts)
  @Column
  shiftId: number;

  @BelongsTo(() => Users)
  users: Users

  @BelongsTo(() => Shifts)
  shifts: Shifts

}
