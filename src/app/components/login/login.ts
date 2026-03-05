import { Component } from '@angular/core';
import { InputFieldComponent } from '../input/input';
import { SubmitButtonComponent } from '../button/button';

@Component({
  selector: 'app-login',
  imports: [InputFieldComponent, SubmitButtonComponent],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login { }