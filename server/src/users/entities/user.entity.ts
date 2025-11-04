import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { TaskEntity } from "../../tasks/entities/task.entity";

@Entity()
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  name: string;

  @Column({ length: 100, unique: true })
  email: string;

  @Column({ length: 255 })
  password: string;

  @OneToMany(() => TaskEntity, task => task.user)
  tasks: TaskEntity[];
}
