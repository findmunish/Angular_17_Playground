import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'impureUppercase',
  pure: false,
  standalone: true
})
export class ImpureUppercasePipe implements PipeTransform {
  transform(value: string): string {
    console.log('ImpureUppercasePipe called');
    if (!value) return '';
    return value.toUpperCase();
  }
}
