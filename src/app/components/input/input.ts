import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-field',
  imports: [FormsModule],
  templateUrl: './input.html',
  styleUrls: ['./input.css'],
  standalone: true
})
export class InputFieldComponent {

  @Input() label!: string;
  @Input() type: string = 'text';
  @Input() placeholder!: string;

  value: string = '';
}