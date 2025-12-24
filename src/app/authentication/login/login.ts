import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule,  } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  imports: [ FormsModule, MatIconModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
showPassword:boolean=false;
password:string='';
email='';
RememberMe:boolean=false;
ischecked:boolean=false
correctpassword='123456'
  passwordError: boolean =false
togglePassword(){
  this.showPassword=!this.showPassword
}
onSubmit(){
  if(this.password===this.correctpassword){
    this.passwordError=false;
    console.log("Login sucessful");
    
  }else{
    this.passwordError=true
  }
}
}
