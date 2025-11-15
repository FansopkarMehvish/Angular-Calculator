import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CalculatorService } from '../service/calculator';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add.html',
  styleUrl: './add.css'
})
export class Add {

  num1!: number;
  num2!: number;
  result: number | null = null;
  errorMessage: string | null = null;

  constructor(private calcService: CalculatorService) {}

  calculate() {
    this.result = null;       
    this.errorMessage = null;   

    this.calcService.addNumbers(this.num1, this.num2).subscribe({
      next: (res: number) => {
        this.result = res;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = "Bad Request";
      }
    });
  }
}
