import { User } from "./user";

export interface Course {
  id: string;
  slug: string;
  title: string;
  isEnrolled?: boolean;
  isOwner?: boolean;
  isOwned?: boolean;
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
  introVideo?: string; // S3 key for intro video
  introVideoDuration?: number; // Duration in minutes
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

  // University and Field association
  universityId?: string | null;
  university?: {
    id: string;
    name: string;
    image?: string | null;
  } | null;
  fieldId?: string | null;
  field?: {
    id: string;
    name: string;
  } | null;

  enrollmentDurationDays?: number | null;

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
  type: "VIDEO" | "QUIZ" | "ATTACHMENT" | "DOCUMENT" | "LIVE_SESSION" | "TEXT";
  isPreview: boolean;
  moduleId: string;
  createdAt: string;
  updatedAt: string;
  completed?: boolean;
  thumbnail?: string;

  // Video-specific fields
  videoUrl?: string;
  videoLesson?: {
    id: string;
    lessonId: string;
    videoUrl: string;
    duration: number;
  };
  attachmentLesson?: {
    attachmentSize: number;
    id: string;
    attachmentUrl: string;
  };

  // Quiz-specific fields
  quiz?: Quiz;

  // Attachment-specific fields
  attachmentUrl?: string;
  attachmentType?: string;
  attachmentSize?: number;

  // Document-specific fields
  documentUrl?: string;
  documentType?: string;

  // Text-only lesson
  textLesson?: {
    id: string;
    lessonId: string;
    content: string;
  };

  userProgress?: {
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
  lessonId: string;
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
  attempts: QuizAttempt[];
}

export enum QuestionType {
  MULTIPLE_CHOICE = "MULTIPLE_CHOICE",
  MULTIPLE_SELECT = "MULTIPLE_SELECT",
  TRUE_FALSE = "TRUE_FALSE",
  FILL_IN_THE_BLANK = "FILL_IN_THE_BLANK",
  MATCHING = "MATCHING",
  ORDERING = "ORDERING",
  NUMERIC = "NUMERIC",
  RATING_SCALE = "RATING_SCALE",
  SHORT_ANSWER = "SHORT_ANSWER",
  LONG_ANSWER = "LONG_ANSWER",
  HOTSPOT = "HOTSPOT",
  CLASSIFICATION = "CLASSIFICATION",
  DRAG_AND_DROP = "DRAG_AND_DROP",
  SLIDER = "SLIDER",
  DRAWING = "DRAWING",
  AUDIO_RESPONSE = "AUDIO_RESPONSE",
  VIDEO_RESPONSE = "VIDEO_RESPONSE",
}

export enum QuestionContentType {
  TEXT = "TEXT",
  IMAGE = "IMAGE",
  AUDIO = "AUDIO",
  VIDEO = "VIDEO",
}

export enum OptionContentType {
  TEXT = "TEXT",
  IMAGE = "IMAGE",
  AUDIO = "AUDIO",
  VIDEO = "VIDEO",
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  type: QuestionType;
  order: number;
  points?: number;

  // Content fields - supports text, image, audio, video
  questionContentType: QuestionContentType;
  questionText?: string;
  questionImage?: string;
  questionAudio?: string;
  questionVideo?: string;

  // Optional field for checking requirements
  isRequired?: boolean;

  // Type-specific settings
  caseSensitive?: boolean; // For FILL_IN_THE_BLANK, SHORT_ANSWER
  exactMatch?: boolean; // For FILL_IN_THE_BLANK
  allowMultiple?: boolean; // For MULTIPLE_SELECT

  // Additional fields for different question types
  minValue?: number;
  maxValue?: number;
  scaleMin?: number;
  scaleMax?: number;
  scaleStep?: number;

  explanation?: string;
  hint?: string;

  createdAt: string;
  updatedAt: string;

  options: QuestionOption[];
}

export interface QuestionOption {
  id: string;
  questionId: string;
  order: number;

  // Content fields - supports text, image, audio, video
  optionContentType: OptionContentType;
  optionText?: string;
  optionImage?: string;
  optionAudio?: string;
  optionVideo?: string;

  isCorrect?: boolean;
  points?: number;
  feedback?: string;

  // Additional fields for different question types
  matchingPair?: string;
  correctPosition?: number;
  category?: string;

  createdAt: string;
  updatedAt: string;
}

// Quiz attempt and result interfaces
export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  attemptNumber: number;
  startedAt: string; // ISO date string
  completedAt: string; // ISO date string
  timeSpent: number | null;
  score: number; // percentage (?)
  totalPoints: number; // points earned
  maxPoints: number; // possible points
  passed: boolean;
  isCompleted: boolean;
  isSubmitted: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  answers: QuizAnswer[];
}

export interface QuizAnswer {
  id: string;
  questionId: string;
  attemptId: string;
  answerText: string | null;
  answerNumber: number | null;
  answerBoolean: boolean | null;
  selectedOptions: string[];
  answerData: any | null; // can refine if structure is known
  isCorrect: boolean;
  pointsEarned: number;
  timeSpent: number | null;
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
