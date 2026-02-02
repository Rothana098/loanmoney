import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-depreciation-fix-three-month',
  templateUrl: './depreciation-fix-three-month.html',
  styleUrl: './depreciation-fix-three-month.css',
  standalone: true,
  imports: [CommonModule],
})

export class DepreciationFixThreeMonth {
  table: string = 'table1';
  tr: string = 'tr1';
  th: string = 'th1';
  td: string = 'td1';

  price: number = 0;
  duration: number = 0;
  interest: number = 0;
  title: string = 'Depreciation Fix 3 month';
  total: number = 0;
  grand_total: number = 0;
  lsLoan: { id: number; prin: number; inter: number; date: string }[] = [];
  months: number[] = Array.from({ length: 48 }, (_, i) => i + 1);

  originalPrice: number = 0;

  generateLoan(
    priceValue: string,
    durationValue: string,
    interestValue: string
  ) {
    this.price = parseFloat(priceValue) || 0;
    this.originalPrice = this.price;
    this.duration = parseInt(durationValue) || 1;
    this.interest = parseFloat(interestValue) || 0;
    this.LoadData();
  }

  LoadData() {
    this.lsLoan = [];
    const principalPerMonth = this.originalPrice / this.duration;
    const today = new Date();
    let remainingPrincipal = this.originalPrice;
    for (let i = 1; i <= this.duration; i++) {
      const interestMonthly = (remainingPrincipal * this.interest) / 100;
      let principalPaid = 0;
      if (i % 3 === 0 || i === this.duration) {
        if (i === this.duration) {
          principalPaid = remainingPrincipal;
        } else {
          principalPaid = principalPerMonth * 3;
        }
        remainingPrincipal -= principalPaid;
      }
      const dueDate = new Date(today);
      dueDate.setMonth(today.getMonth() + i);
      this.lsLoan.push({
        id: i,
        prin: principalPaid,
        inter: interestMonthly,
        date: dueDate.toLocaleDateString(),
      });
    }
    this.total = this.lsLoan.reduce((sum, loan) => sum + loan.inter, 0);
    this.grand_total = this.price + this.total;
  }
}
