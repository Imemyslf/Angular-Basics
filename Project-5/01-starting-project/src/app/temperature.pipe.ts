import { output, Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temp',
  standalone: true,
})
export class TemperaturePipe implements PipeTransform {
  transform(
    value: number | string,
    inputType: 'cel' | 'fah',
    outputType: 'cel' | 'fah'
  ) {
    let val: number;

    if (typeof value === 'string') {
      val = parseFloat(value);
    } else {
      val = value;
      }
      
    if (inputType === 'cel' && outputType === 'fah') { 
      const outputTemp = val * (9 / 5) + 32;
      return `${outputTemp} °F`;
    } else if (inputType === 'fah' && outputType === 'cel') {
      const outputTemp = (val - 32) * (5 / 9);
      return `${outputTemp} °C`;
    }
    return `${val}`;
  }
}
