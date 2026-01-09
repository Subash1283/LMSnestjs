import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Role } from '../role.enum';
import { Courseofferring } from 'src/module/course/offering/course.offering.entity';
import { Submission } from 'src/module/academics/student/student.entity';
import { Assignment } from 'src/assignment/entity/assignment.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: Role,
    
  })
  role: Role;

  @OneToMany(() => Courseofferring, courseofferring => courseofferring.teacher)
  courseofferring: Courseofferring[];

  @OneToMany(() => Submission, (submission) => submission.student)
  submissions: Submission[];

  @OneToMany(() => Submission, (submission) => submission.teacher)
  receivedSubmissions: Submission[];

  @OneToMany(() => Assignment, (assignment) => assignment.teacher)
  assignments: Assignment[];
}
