import { Table, Column, Model } from 'sequelize-typescript';

@Table
export class Users extends Model {

  @Column
  name: string;

  @Column
  email: string;

  @Column
  password: string;

  @Column
  role: string;
}
