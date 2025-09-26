import { Database, Tables, Enums } from './database.types';

export type IssueStatus = Enums<'issue_status'>;
export type IssuePriority = Enums<'issue_priority'>;
export type IssueCategory = Enums<'issue_category'>;

export type Profile = Tables<'profiles'>;

// This type combines the issue data with related data (reporter profile, counts)
// for easier use in components.
export type IssueWithDetails = Tables<'issues'> & {
  reporter: Pick<Profile, 'full_name' | 'avatar_url'> | null;
  upvotes: { count: number }[]; // Supabase returns counts as an array of objects
  comments: { count: number }[];
  // We'll also add a client-side flag to check if the current user has upvoted
  currentUserHasUpvoted?: boolean;
};

export type CommentWithProfile = Tables<'comments'> & {
  profiles: Pick<Profile, 'full_name' | 'avatar_url'> | null;
};
