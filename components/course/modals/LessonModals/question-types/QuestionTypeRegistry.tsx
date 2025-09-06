"use client";

import React from "react";
import { QuestionType } from "@/types/course";
import { BaseQuestionTypeProps } from "./BaseQuestionType";
import MultipleChoiceQuestion from "./MultipleChoiceQuestion";
import MultipleSelectQuestion from "./MultipleSelectQuestion";
import TrueFalseQuestion from "./TrueFalseQuestion";
import FillInTheBlankQuestion from "./FillInTheBlankQuestion";

// Registry of question type components
export const questionTypeComponents: Partial<
  Record<QuestionType, React.ComponentType<BaseQuestionTypeProps>>
> = {
  MULTIPLE_CHOICE: MultipleChoiceQuestion,
  MULTIPLE_SELECT: MultipleSelectQuestion,
  TRUE_FALSE: TrueFalseQuestion,
  FILL_IN_THE_BLANK: FillInTheBlankQuestion,
  // Add more question types here as they are implemented
  // MATCHING: MatchingQuestion,
  // ORDERING: OrderingQuestion,
  // NUMERIC: NumericQuestion,
  // RATING_SCALE: RatingScaleQuestion,
  // SHORT_ANSWER: ShortAnswerQuestion,
  // LONG_ANSWER: LongAnswerQuestion,
};

// Question type labels
export const questionTypeLabels: Record<QuestionType, string> = {
  MULTIPLE_CHOICE: "اختيار من متعدد",
  MULTIPLE_SELECT: "اختيار متعدد",
  TRUE_FALSE: "صح أم خطأ",
  FILL_IN_THE_BLANK: "املأ الفراغات",
  MATCHING: "مطابقة",
  ORDERING: "ترتيب",
  NUMERIC: "إدخال رقمي",
  RATING_SCALE: "مقياس التقييم",
  SHORT_ANSWER: "إجابة قصيرة",
  LONG_ANSWER: "إجابة مطولة",
  HOTSPOT: "نقطة ساخنة",
  CLASSIFICATION: "تصنيف",
  DRAG_AND_DROP: "سحب وإفلات",
  SLIDER: "شريط تمرير",
  DRAWING: "رسم",
  AUDIO_RESPONSE: "إجابة صوتية",
  VIDEO_RESPONSE: "إجابة فيديو",
};

// Get question type component
export function getQuestionTypeComponent(questionType: QuestionType) {
  return questionTypeComponents[questionType] || null;
}

// Check if question type is supported
export function isQuestionTypeSupported(questionType: QuestionType): boolean {
  return questionType in questionTypeComponents;
}

// Get supported question types
export function getSupportedQuestionTypes(): QuestionType[] {
  return Object.keys(questionTypeComponents) as QuestionType[];
}
