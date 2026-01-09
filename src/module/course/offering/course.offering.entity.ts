import { Subject } from "src/module/academics/subject/subject.entity";
import { Faculty } from "src/module/academics/faculty/faculty.entity";
import { Semester } from "src/module/academics/semester/semester.entity";
import { Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "src/module/user/entity/user.entity";

@Entity()
@Index(['faculty','semester','subject'],{unique:true})
export class Courseofferring{
    @PrimaryGeneratedColumn()
    id:number;
    
    @ManyToOne(()=>Faculty,faculty=>faculty.courseofferring)
    @JoinColumn({name:'faculty_id'})
    faculty:Faculty;
     
    @ManyToOne(()=>Semester,semester=>semester.courseOfferring)
    @JoinColumn({name:'semester_id'})
    semester:Semester;
    
    @ManyToOne(()=>Subject,subject=>subject.courseofferring)
    @JoinColumn({name:'subject_id'})
    subject:Subject;
    
    @ManyToOne(()=>User,user=>user.courseofferring)
    @JoinColumn({name:'teacher_id'})
    teacher:User;
}