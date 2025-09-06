"use client";

import {
  QuestionOption,
  QuestionType,
  QuestionContentType,
  OptionContentType,
} from "@/types/course";

export interface BaseQuestionTypeProps {
  questionData: Partial<QuizQuestionWithFiles>;
  onDataChange: (data: Partial<QuizQuestionWithFiles>) => void;
  isEditing?: boolean;
}

export interface QuizQuestionWithFiles {
  id?: string;
  type: QuestionType;
  order?: number;
  points?: number;
  questionContentType?: QuestionContentType;
  questionText?: string;
  questionImage?: string;
  questionImageFile?: File;
  isRequired?: boolean;
  explanation?: string;
  hint?: string;
  options: QuestionOptionWithFiles[];
  // Type-specific properties
  caseSensitive?: boolean;
  exactMatch?: boolean;
  allowMultiple?: boolean;
}

export interface QuestionOptionWithFiles extends QuestionOption {
  optionImageFile?: File;
}

export interface QuestionTypeComponent {
  (props: BaseQuestionTypeProps): JSX.Element;
}
