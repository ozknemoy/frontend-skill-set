export interface Annotation {
  id: string;
  startOffset: number;
  endOffset: number;
  text: string;
  note: string;
  color: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  annotations: Annotation[];
}

export interface AnnotationSelectionRange {
  start: number;
  end: number;
}
export interface NewAnnotation {
  note: string;
  color: string;
}
