import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-page',
  imports: [RouterLink],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})

export class DashboardPage {
  menuItems = [
    { title: 'Depreciation Fix', icon: 'bi bi-bank', color: 'skyblue', RouterLink: '/depreciation-fix' },
    { title: 'Depreciation Fix Principal', icon: 'bi bi-bank', color: 'skyblue', RouterLink: '/depreciation-fix-principal' },
    { title: 'Depreciation Fix 3 month', icon: 'bi bi-bank', color: 'skyblue', RouterLink: '/depreciation-fix-three-month' },
    { title: 'Member', icon: 'bi bi-people', color: 'skyblue', RouterLink: '/member' },
    { title: 'Exit', icon: 'bi bi-box-arrow-right', color: 'skyblue', RouterLink: '/login-page' }
  ];
}
