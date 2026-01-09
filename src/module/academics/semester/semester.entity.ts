import { Courseofferring } from "src/module/course/offering/course.offering.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Semester{
    @PrimaryGeneratedColumn()
    id:number;
    
    @Column()
    semesterName:string;
    
    @OneToMany(()=>Courseofferring,courseofferring=>courseofferring.semester)
    courseOfferring:Courseofferring[]



}