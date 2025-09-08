import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'test',
  standalone: true,
  pure: true,
})
export class TestPipe implements PipeTransform {

  public transform(value: string[]): string {
    return value.join(' ');
  }

}
