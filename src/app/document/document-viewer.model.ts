export interface DocumentData {
  name: string;
  pages: PageData[];
  annotations: AnnotationData[];
}

export interface PageData {
  number: number;
  imageUrl: string;
  annotations?: AnnotationData[];
}

export interface AnnotationData {
  id: string;
  pageNumber: number;
  x: number;
  y: number;
  text: string;
}
