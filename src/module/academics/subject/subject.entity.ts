import { Courseofferring } from "src/module/course/offering/course.offering.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Subject{
    @PrimaryGeneratedColumn()
    id:number;
    
    @Column()
    subjectName:string;

    @Column()
    subjectCode:string;

    @OneToMany(()=>Courseofferring,courseofferring=>courseofferring.subject)
    courseofferring:Courseofferring[]



}