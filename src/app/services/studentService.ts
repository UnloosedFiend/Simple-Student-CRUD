import { Injectable } from "@angular/core";
import { Student } from "../models/student";
import { HttpClient } from "@angular/common/http";
import { CreateStudent } from "../models/create-student";

@Injectable({
providedIn: 'root'
})
export class StudentService{

    constructor(private http: HttpClient)
    {
    }

    private apiUrl = 'https://localhost:7061/api/student';
    getStudents()
    {
        return this.http.get<Student[]>(this.apiUrl);
    }
    addStudent(student : CreateStudent)
    {
        return this.http.post(this.apiUrl,student);
    }
    updateStudent(id: number, student: Student)
    {
        return this.http.put(`${this.apiUrl}/${id}`,{name: student.name,marks: student.marks});
    }
    deleteStudent(id: number)
    {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
    getStudentById(id : number)
    {
        return this.http.get<Student>(`${this.apiUrl}/${id}`);
    }
 }
