
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Student } from './models/student';
import { StudentService } from './services/studentService';
import { StudentList } from "./student-list/student-list";
import { StudentForm } from './student-form/student-form';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule,StudentList,StudentForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('student-crud');

  constructor(private studentService : StudentService)
  {
  }

  editingStudentId: number | null = null;
  selectedStudent: Student | null = null;

  onStudentSelected(event: {
    student: Student,
    index: number
  })
  {
    this.selectedStudent = event.student;
    this.editingStudentId = event.student.id;
  }

  onStudentSaved(student:Student)
  {
    if(this.editingStudentId===null)
    {
      const dto ={
        name:student.name,
        marks:student.marks
      };
      this.studentService.addStudent(dto).subscribe(response => console.log(response));
    }
    else{
      this.studentService.updateStudent(
                this.editingStudentId,
                student
            ).subscribe(response =>
            {
                console.log(response);
                this.editingStudentId = null;
                this.selectedStudent = null;
            });
    }
  }


  
}


