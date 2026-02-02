import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})

export class LoginPage {
  constructor(private navPage: Router) {}

  dot1 = '';
  dot2 = '';
  dot3 = '';
  dot4 = '';
  pwd = '';

  fnNumClick(x: string) {
    this.pwd += x;
    if (this.dot1 == '') {
      this.dot1 = 'active';
    } else if (this.dot2 == '') {
      this.dot2 = 'active';
    } else if (this.dot3 == '') {
      this.dot3 = 'active';
    } else if (this.dot4 == '') {
      this.dot4 = 'active';
    }
    if (this.dot4 == 'active') {
      if (this.pwd == '9999') {
        this.navPage.navigate(['/dashboard-page']);
      } else {
        this.fnClear();
        this.pwd = '';
        alert('Invalid Password');
      }
    }
  }

  fnClear() {
    this.dot1 = '';
    this.dot2 = '';
    this.dot3 = '';
    this.dot4 = '';
    this.pwd = '';
  }

  fnDelete() {
    if (this.dot4 != '') {
      this.dot4 = '';
    } else if (this.dot3 != '') {
      this.dot3 = '';
    } else if (this.dot2 != '') {
      this.dot2 = '';
    } else if (this.dot1 != '') {
      this.dot1 = '';
    }
    if (this.dot4 == 'active') {
      alert('Done');
    }
  }
}