import { Component, Injectable, input } from '@angular/core';
import { UserComponent } from './features/user/components/user/user.component';
import { UserProfileComponent } from './features/user/components/user-profile/user-profile.component';

interface User {
  id: number;
  name: string;
  email: string;
  readonly accountType: string;
  getFullName(): string;
}

@Component({
  selector: 'app-root',
  imports: [UserComponent, UserProfileComponent],
  templateUrl: './app.testing.html',
  styles: `
    .testing-page {
      display: grid;
      min-height: 100dvh;
      place-items: center;
      padding: 24px;
      background: #07131d;
      color: #eaf5ff;
      font-family: sans-serif;
    }

    h1 {
      margin: 0;
    }
  `,
})
export class AppTestingComponent {
  user: User = {
    id: 1,
    name: 'John Doe',
    email: 'sdfsd@gmail.com',
    accountType: 'premium',
    getFullName() {
      return `${this.name} (${this.accountType})`;
    },
  };

  displayUserInfo(user: User): void {
    console.log(`User ID: ${user.id}`);
    console.log(`Name: ${user.name}`);
    console.log(`Email: ${user.email}`);
    console.log(`Account Type: ${user.accountType}`);
    console.log(`Full Name: ${user.getFullName()}`);
  }

  fullName = 'Angular 17';
  job = 'Developer';
  greeting = `Hello, ${this.fullName}! You are a ${this.job}.`;

  age = 30;
  price = 19.99;
  quantity = 5;
  total = this.price * this.quantity;

  isActive = true;
  listNumber = [1, 2, 3, 4, '5'];

  constructor() {
    console.log(`age is ${this.age}`);
    console.log(`price is ${this.price}`);
    console.log(`quantity is ${this.quantity}`);
    console.log(`total is ${this.total}`);
    console.log(`USER INFO:`);
    this.displayUserInfo(this.user);
    console.log(this.greeting);
  }
}

@Injectable({
  providedIn: 'root',
})
export class DataService {
  getData(): string {
    return 'Data from DataService';
  }
  constructor() {
    console.log(this.getData());
  }
}

@Component({
  selector: 'app-product-detail',
  template: '',
  // standalone: true
  // imports: [RouterOutlet]
  // template: `/app.html`
  // styleUrl : `/app.css`
})
export class ProductDetailComponent {
  productName = input('');
  price = input<number>();

  constructor() {
    console.log(`Product Name: ${this.productName()}`);
    console.log(`Price: ${this.price()}`);
  }
}
