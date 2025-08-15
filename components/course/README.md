# Course Components

This directory contains reusable components for the course-related pages in the application.

<!-- Last updated: $(date) -->

## Components

### AllCoursesHeader

Header component for the all-courses page with search functionality and navigation.

**Props:**

- `searchQuery: string` - Current search query
- `onSearchChange: (query: string) => void` - Search query change handler

### CategoryFilter

Component for filtering courses by category.

**Props:**

- `categories: Category[]` - Array of categories with count and icon data
- `selectedCategory: string` - Currently selected category ID
- `onCategoryChange: (categoryId: string) => void` - Category change handler

### CourseFilters

Component for filtering and sorting courses with view mode toggle.

**Props:**

- `selectedLevel: string` - Currently selected level filter
- `onLevelChange: (level: string) => void` - Level change handler
- `sortBy: string` - Current sort option
- `onSortChange: (sort: string) => void` - Sort change handler
- `viewMode: "grid" | "list"` - Current view mode
- `onViewModeChange: (mode: "grid" | "list") => void` - View mode change handler
- `coursesCount: number` - Number of available courses

### CourseCard

Individual course card component with hover effects and badges.

**Props:**

- `course: Course` - Course data
- `categories: Category[]` - Array of categories for lookup
- `viewMode: "grid" | "list"` - Current view mode

### CoursesGrid

Grid/list component that displays filtered and sorted courses.

**Props:**

- `courses: Course[]` - Array of courses to display
- `categories: Category[]` - Array of categories for lookup
- `viewMode: "grid" | "list"` - Current view mode

## Usage

```tsx
import {
  AllCoursesHeader,
  CategoryFilter,
  CourseFilters,
  CoursesGrid
} from "@/components/course"

// Use in your page component
<AllCoursesHeader
  searchQuery={searchQuery}
  onSearchChange={setSearchQuery}
/>

<CategoryFilter
  categories={categories}
  selectedCategory={selectedCategory}
  onCategoryChange={setSelectedCategory}
/>

<CourseFilters
  selectedLevel={selectedLevel}
  onLevelChange={setSelectedLevel}
  sortBy={sortBy}
  onSortChange={setSortBy}
  viewMode={viewMode}
  onViewModeChange={setViewMode}
  coursesCount={courses.length}
/>

<CoursesGrid
  courses={courses}
  categories={categories}
  viewMode={viewMode}
/>
```

## Integration with Server Actions

These components work with the server actions in `@/server-actions/course.ts`:

- `getCourses()` - Fetch courses with filtering and sorting
- `getCategoriesWithCount()` - Fetch categories with count and icon data

## Types

The components use types from `@/types/course.ts`:

- `Course` - Course data structure
- `Category` - Category data structure with UI fields (icon, count)
