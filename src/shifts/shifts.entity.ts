import { Table, Column, Model } from 'sequelize-typescript';

@Table
export class Shifts extends Model {
  @Column
  startTime: string;

  @Column
  endTime: string;

  @Column
  location: string;
}
