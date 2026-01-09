import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from 'typeorm';
import { User } from 'src/module/user/entity/user.entity';
import { Assignment } from 'src/assignment/entity/assignment.entity';

@Entity()
export class Submission {

  @PrimaryGeneratedColumn()
  id: number;

  // Which student submitted
  @ManyToOne(() => User, (user) => user.submissions, { eager: true })
  student: User;

  // Which teacher receives it
  @ManyToOne(() => User, (user) => user.receivedSubmissions, { eager: true })
  teacher: User;

  // Which assignment it belongs to
  @ManyToOne(() => Assignment, (assignment) => assignment.submissions, { eager: true })
  assignment: Assignment;

  // Optional file URL
  @Column({ nullable: true })
  fileUrl: string;

  // Optional written answer
  @Column({ type: 'text', nullable: true })
  answerText: string;

  // Time of submission
  @CreateDateColumn()
  submittedAt: Date;
}
