import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-depreciation-fix',
  templateUrl: './depreciation-fix.html',
  styleUrls: ['./depreciation-fix.css'],
  standalone: true,
  imports: [CommonModule],
})

export class DepreciationFix {
  table: string = 'table1';
  tr: string = 'tr1';
  th: string = 'th1';
  td: string = 'td1';

  price: number = 0;
  duration: number = 0;
  interest: number = 0;
  title: string = 'Depreciation Fix';
  total: number = 0;
  grand_total: number = 0;
  lsLoan: { id: number; prin: number; inter: number; date: string }[] = [];
  months: number[] = Array.from({ length: 48 }, (_, i) => i + 1);

  generateLoan(
    priceValue: string,
    durationValue: string,
    interestValue: string
  ) {
    this.price = parseFloat(priceValue) || 0;
    this.duration = parseInt(durationValue) || 1;
    this.interest = parseFloat(interestValue) || 0;
    this.LoadData();
  }
  
  LoadData() {
    this.lsLoan = [];
    const principal = this.price / this.duration;
    const interest_monthly = (this.price * this.interest) / 100;
    const today = new Date();
    for (let i = 1; i <= this.duration; i++) {
      const dueDate = new Date(today);
      dueDate.setMonth(today.getMonth() + i);
      this.lsLoan.push({
        id: i,
        prin: principal,
        inter: interest_monthly,
        date: dueDate.toLocaleDateString(),
      });
    }
    this.total = this.lsLoan.reduce((sum, loan) => sum + loan.inter, 0);
    this.grand_total = this.price + this.total;
  }
}
