import { Component, EventEmitter, Output } from '@angular/core';
import { Student } from '../models/student';
import { StudentService } from '../services/studentService';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  constructor( private studentService: StudentService,
    private cdr: ChangeDetectorRef
  )
  {
  }

  studentlist: Student[] =[];
  studentLoaded = false;
  searchId =0;
  searchedStudent: Student | null = null;

  @Output()
  studentSelected= new EventEmitter<{
    student: Student,
    index : number
  }>();


selectStudent(student :Student, index: number)
  {
    this.studentSelected.emit({
      student,
      index
    });
  }


deleteStudent(id: number)
{
  this.studentService.deleteStudent(id).subscribe(() => {
  this.loadStudent();
  });
  
}
loadStudent()
{
  this.studentService.getStudents().subscribe(data => {

    this.studentlist = data;
    this.studentLoaded = true;

    this.cdr.detectChanges();

  });
}
  

searchStudent()
{
  this.studentService.getStudentById(this.searchId).subscribe({next: (student) =>
        {
            this.searchedStudent = student;
        },
        error: () =>
        {
            this.searchedStudent = null;
            alert("Student not found");
        }
        });

}

}

