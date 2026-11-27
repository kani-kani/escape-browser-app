export interface ExplanationImage {
  src: string;
  alt: string;
  caption?: string;
  explanation?: string;
}

export interface ExplanationTruthDropdown {
  buttonLabel: string;
  description?: string | string[];
  images?: ExplanationImage[];
  detail?: string | string[];
  detailImages?: ExplanationImage[];
}

export interface ExplanationItem {
  id: string;
  stepTitle: string;
  questionSummary: string | string[];
  questionSummaryImages?: ExplanationImage[];
  answer: string;
  answerImages?: ExplanationImage[];
  truthDropdown?: ExplanationTruthDropdown[];
  detail?: string | string[];
  detailImages?: ExplanationImage[];
}