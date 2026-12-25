import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShortNamePipe } from '../../../../shared/pipes/short-name-pipe';

@Component({
  selector: 'app-user-profile',
  imports: [FormsModule, ShortNamePipe],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss',
})
export class UserProfileComponent {
  name = 'Tien';
  age = 24;
  email = 'tien@example.com';

  readonly initialAge = 24;

  increaseAge(): void {
    this.age += 1;
  }

  decreaseAge(): void {
    if (this.age > 0) {
      this.age -= 1;
    }
  }

  resetAge(): void {
    this.age = this.initialAge;
  }
}
