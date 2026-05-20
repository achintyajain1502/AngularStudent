import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { disabled } from '@angular/forms/signals';
import { ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class StudentsComponent {

  @ViewChild('detailCard') detailCard!: ElementRef;

  studentName = '';
  studentAge = null;
  studentdob='';
  studentCourse= '';
  studentContact='';
  studentimg: string = '';

  disabled: boolean = false;
  students: any[] = [];
  selectedStudent: any = null;

  editIndex: number | null = null;

addStudent() {
  if (!this.studentName || this.studentName.trim() === '') {
    this.disabled = true;
    return;
  }

  this.disabled = false;
  this.studentContact = (this.studentContact || '')
      .slice(0, 10);
  const studentData = {
    name: this.studentName,
    age: this.studentAge,
    dob: this.studentdob,
    contact: this.studentContact,
    course: this.studentCourse,
    img: this.studentimg || 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
  };
  if (this.editIndex === null) {
    this.students.push(studentData);
  } else {
    this.students[this.editIndex] = studentData;
    this.editIndex = null;
  }

  this.clearForm();
}

  deleteStudent(index: number) {

    this.students.splice(index, 1);

    this.toggleStudent(null); 
  }

  editStudent(index: number) {

  const s = this.students[index];

  this.studentName = s.name;
  this.studentAge = s.age;
  this.studentdob = s.dob;
  this.studentContact = s.contact;
  this.studentCourse = s.course;
  this.studentimg = s.img;

  this.editIndex = index;

  this.selectedStudent = null; // optional: close details panel
}

  toggleStudent(student: any) {
    if (this.selectedStudent === student) {
      this.selectedStudent = null;
    } else {
      this.selectedStudent = student;

      setTimeout(() => {
        this.detailCard?.nativeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 100);
    }
  }

onImageSelected(event: any) {
  const file = event.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    this.studentimg = reader.result as string;
  };

  reader.readAsDataURL(file);
}

clearForm() {
  this.studentName = '';
  this.studentAge = null;
  this.studentdob = '';
  this.studentContact = '';
  this.studentCourse = '';
  this.studentimg = 'https://cdn-icons-png.flaticon.com/512/149/149071.png';
}
}