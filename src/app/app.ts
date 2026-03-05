import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Login } from './components/login/login';
import { ThreeBackgroundComponent } from './components/three/three';
import { InputFieldComponent } from './components/input/input';
import { SubmitButtonComponent } from './components/button/button';

@Component({
  selector: 'app-root',
  imports: [Login, ThreeBackgroundComponent],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tercertareaangular');
}
