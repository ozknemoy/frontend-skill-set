import { Pipe, PipeTransform } from '@angular/core';
import { AnnotationData } from '../document-viewer.model';

@Pipe({ name: 'filterByPage' })
export class FilterByPagePipe implements PipeTransform {
  transform(annotations: AnnotationData[] | undefined, pageNumber: number): AnnotationData[] {
    return (annotations ?? []).filter((a) => a.pageNumber === pageNumber);
  }
}
