import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-field',
  templateUrl: './input.html',
  styleUrls: ['./input.css'],
  imports: [FormsModule]
})
export class InputFieldComponent {

  @Input() label!: string;
  @Input() type: string = 'text';
  @Input() placeholder!: string;

  value: string = '';
  focused = false;

  onMouseMove(event: MouseEvent) {
    const element = event.currentTarget as HTMLElement;

    const rect = element.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    element.style.transform =
      `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

  }

  onMouseLeave() {
    const element = document.querySelector('.input-wrapper') as HTMLElement;

    if (element) {
      element.style.transform =
        'perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
  }
}