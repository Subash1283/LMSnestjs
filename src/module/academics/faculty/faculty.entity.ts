import { Courseofferring } from "src/module/course/offering/course.offering.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Faculty{
    @PrimaryGeneratedColumn()
    id:number;
    
    @Column()
    facultyName:string;
     
    @OneToMany(()=>Courseofferring,course=>course.faculty)
    courseofferring:Courseofferring[]


}