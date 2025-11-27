import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reusable-button',
  imports: [],
  templateUrl: './reusable-button.component.html',
  styleUrl: './reusable-button.component.css',
})
export class ReusableButtonComponent {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() label: string = 'click me';
  @Input() route?: string;
  @Input() routeId?: number | string;
  @Input() disabled: boolean = false;
  @Input() btnClass: string = 'btn btn-outline-success';
  @Output() clicked = new EventEmitter<void>();

  constructor(private router: Router) { }

  onClick() {
    if (this.route) {
      let fullRoute = this.routeId ? `${this.route}/${this.routeId}` : this.route;
      this.router.navigate([fullRoute]);
    } else {
      this.clicked.emit();
    }
  }
}
