import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../services/studentService';
import { Student } from '../models/student';
import { Input } from '@angular/core';
import { OnChanges,SimpleChanges } from '@angular/core';
import { Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-student-form',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm implements OnChanges {

  constructor(private studentService : StudentService)
  {
    const 
    _service = studentService;
  }
studentId = 0;
studentName= "";
studentMarks =0;

clearForm()
{
  this.studentId = 0;
  this.studentName ="";
  this.studentMarks = 0
}

@Input()
selectedStudent: Student | null = null;

@Output()
studentSaved = new EventEmitter<Student>();


ngOnChanges(changes: SimpleChanges) {
  if(this.selectedStudent)
  {
    this.studentId = this.selectedStudent.id;
    this.studentName = this.selectedStudent.name;
    this.studentMarks = this.selectedStudent.marks;
  }
}

saveStudent()
{
  if(this.studentName.trim()==="" && this.studentId<=0)
  {
    return;
  }
  else
  {
    const student : Student = {
      id:this.studentId,
      name:this.studentName,
      marks:this.studentMarks
    };

    this.studentSaved.emit(student);
    this.clearForm();
  }
}


}
