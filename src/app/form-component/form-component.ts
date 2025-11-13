import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-form-component',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form-component.html',
  styleUrl: './form-component.css',
})
export class FormComponent { 
  
  form: FormGroup;

  constructor (private formBuilder: FormBuilder){
    this.buildForm();
  /* this.form.valueChanges
    .pipe(debounceTime(10000)
  )
  .subscribe(value => {
    console.log(value);
  });*/


  }
  
  private buildForm(){
    this.form = this.formBuilder.group({
      name: new FormControl('', [Validators.required]),
      date: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.email]),
      text: new FormControl('', [Validators.maxLength(200)]),
      category: new FormControl('', [Validators.required]),
      gender: new FormControl('', [Validators.required])
    });
  }

  save(event: Event){

    event.preventDefault();
    const value = this.form.value;
    console.log(value);

  }

  get emailField(){
    return this.form.get('email');
  }

  doSomeThing(){
    console.log('click');
  }
}
