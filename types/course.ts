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
  type: "VIDEO" | "ATTACHMENT" | "DOCUMENT" | "LIVE_SESSION" | "TEXT";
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
