import { User } from "./user";

export interface Course {
  id: string;
  title: string;
  isEnrolled?: boolean;
  isOwner?: boolean;
  subtitle?: string;
  description: string;
  categories: Category[];
  category?: string; // For backward compatibility
  price: number;
  originalPrice?: number;
  level: string;
  duration: number;
  lessons?: number; // For backward compatibility
  thumbnail?: string;
  image?: string; // For backward compatibility
  status: "DRAFT" | "PUBLISHED" | "PENDING_REVIEW";
  createdAt: string;
  updatedAt: string;
  teacher: User;
  instructor?:
    | User
    | {
        name: string;
        title: string;
        avatar: string;
        bio: string;
        students: number;
        courses: number;
        rating: number;
        experience: string;
      }; // For backward compatibility
  modules: Module[];
  totalLessons?: number;
  discountPercentage?: number;
  discount?: number; // For backward compatibility
  _count?: {
    enrollments?: number;
    lessons?: number;
  };
  rating: number;
  ratingCount: number;
  reviewsCount?: number; // For backward compatibility
  students?: number; // For backward compatibility
  lessonsCount: number;
  comments: Comment[];
  language?: string;
  requirements?: string[];
  learningPoints?: string[];
  whatYouWillLearn?: string[]; // For backward compatibility
  targetAudience?: string[];
  faqs?: Array<{ question: string; answer: string }>;
  features?: string[]; // For backward compatibility
  tags?: string[]; // For backward compatibility
  lastUpdated?: string; // For backward compatibility
  createdDate?: string; // For backward compatibility
  hasSubtitles?: boolean; // For backward compatibility
  hasCertificate?: boolean; // For backward compatibility
  hasLifetimeAccess?: boolean; // For backward compatibility
  hasMoneyBackGuarantee?: boolean; // For backward compatibility

  // Additional fields for UI
  isPopular?: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  courseId: string;
  createdAt: string;
  updatedAt: string;
  lessons: Lesson[];
  isExpanded?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  notes?: string;
  description: string;
  order: number;
  duration: number;
  type: "VIDEO" | "QUIZ" | "ATTACHMENT" | "DOCUMENT" | "LIVE_SESSION";
  isPreview: boolean;
  moduleId: string;
  createdAt: string;
  updatedAt: string;
  completed?: boolean;
  thumbnail?: string;

  // Video-specific fields
  videoUrl?: string;

  // Quiz-specific fields
  quiz?: Quiz;

  // Attachment-specific fields
  attachmentUrl?: string;
  attachmentType?: string;
  attachmentSize?: number;

  // Document-specific fields
  documentUrl?: string;
  documentType?: string;

  userProgress: {
    id: string;
    userId: string;
    lessonId: string;
    progress: number;
    isCompleted: boolean;
  }[];
  _count?: {
    comments: number;
  };
}

// Quiz-related interfaces
export interface Quiz {
  id: string;
  title: string;
  description: string;
  timeLimit?: number; // in minutes
  passingScore?: number; // percentage
  allowRetakes: boolean;
  maxAttempts?: number;
  shuffleQuestions: boolean;
  shuffleAnswers: boolean;
  showResults: boolean;
  showCorrectAnswers: boolean;
  createdAt: string;
  updatedAt: string;
  questions: QuizQuestion[];
}

export type QuestionType =
  | "MULTIPLE_CHOICE"
  | "MULTIPLE_SELECT"
  | "TRUE_FALSE"
  | "FILL_IN_THE_BLANK"
  | "MATCHING"
  | "ORDERING"
  | "NUMERIC"
  | "RATING_SCALE"
  | "SHORT_ANSWER"
  | "LONG_ANSWER"
  | "HOTSPOT"
  | "CLASSIFICATION"
  | "DRAG_AND_DROP"
  | "SLIDER"
  | "DRAWING"
  | "AUDIO_RESPONSE"
  | "VIDEO_RESPONSE";

export type ContentType = "TEXT" | "IMAGE";

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  order: number;
  points: number;

  // Content fields - either text or image as main content
  questionContentType: ContentType;
  questionText?: string;
  questionImage?: string;

  // Additional content fields
  questionAudio?: string;
  questionVideo?: string;
  questionHtml?: string;

  // Type-specific settings
  caseSensitive?: boolean; // For FILL_IN_THE_BLANK, SHORT_ANSWER
  exactMatch?: boolean; // For FILL_IN_THE_BLANK
  allowMultiple?: boolean; // For MULTIPLE_SELECT
  scaleMin?: number; // For RATING_SCALE, SLIDER
  scaleMax?: number; // For RATING_SCALE, SLIDER
  scaleStep?: number; // For SLIDER
  minValue?: number; // For NUMERIC
  maxValue?: number; // For NUMERIC

  explanation?: string;
  feedback?: string;

  quizId: string;
  createdAt: string;
  updatedAt: string;

  options: QuestionOption[];
}

export interface QuestionOption {
  id: string;
  order: number;

  // Content fields - either text or image as main content
  optionContentType: ContentType;
  optionText?: string;
  optionImage?: string;

  // Additional content fields
  optionAudio?: string;
  optionVideo?: string;

  isCorrect: boolean;
  feedback?: string;

  // Type-specific fields
  matchingPair?: string; // For MATCHING
  correctPosition?: number; // For ORDERING
  category?: string; // For CLASSIFICATION

  questionId: string;
  createdAt: string;
  updatedAt: string;
}

// Quiz attempt and result interfaces
export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  score: number;
  totalPoints: number;
  percentage: number;
  timeSpent: number; // in seconds
  isCompleted: boolean;
  startedAt: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  answers: QuizAnswer[];
}

export interface QuizAnswer {
  id: string;
  questionId: string;
  attemptId: string;

  // Answer content based on question type
  textAnswer?: string;
  selectedOptionIds?: string[];
  numericAnswer?: number;
  booleanAnswer?: boolean;
  orderingAnswer?: { optionId: string; position: number }[];
  matchingAnswer?: { optionId: string; matchedWith: string }[];
  classificationAnswer?: { optionId: string; category: string }[];
  ratingAnswer?: number;
  audioAnswer?: string;
  videoAnswer?: string;
  drawingAnswer?: string; // JSON string of drawing data

  isCorrect?: boolean;
  pointsEarned: number;
  timeSpent: number; // in seconds

  createdAt: string;
  updatedAt: string;
}

export interface EditCourseData {
  title: string;
  description: string;
  categories: string[];
  price: number;
  duration: number;
  level: string;
  thumbnail?: File;
}

export interface Comment {
  id: string;
  content: string;
  lessonId: string;
  userId: string;
  parentCommentId?: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    profileImage?: string;
  };
  childrenComment?: Comment[];
  _count?: {
    childrenComment: number;
  };
}
export interface EnrolledCourse {
  id: string;
  course: Course;
  progress: number;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  icon?: string; // For UI display
  count?: number; // For UI display
  createdAt: string;
  updatedAt: string;
}
