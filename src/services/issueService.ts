import { supabase } from '@/lib/supabaseClient'
import { TablesInsert, Tables } from '@/types/database.types'
import { IssueWithDetails, CommentWithProfile } from '@/types'
import toast from 'react-hot-toast'

// ============================================================================
// == Core Issue Functions
// ============================================================================

export const getIssues = async (): Promise<{ data: IssueWithDetails[] | null, error: any }> => {
  const { data, error } = await supabase
    .from('issues')
    .select(`
      *,
      reporter:profiles (full_name, avatar_url),
      upvotes (count),
      comments (count)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    toast.error(`Failed to fetch issues: ${error.message}`);
    console.error('Error fetching issues:', error);
  }

  // Supabase returns counts as an array, so we flatten it for easier access
  const formattedData = data?.map(issue => ({
    ...issue,
    upvotes: issue.upvotes[0]?.count || 0,
    comments: issue.comments[0]?.count || 0,
  })) as unknown as IssueWithDetails[];

  return { data: formattedData || [], error };
};

export const getIssueById = async (id: string, userId?: string): Promise<{ data: IssueWithDetails | null, error: any }> => {
  const { data, error } = await supabase
    .from('issues')
    .select(`
      *,
      reporter:profiles (full_name, avatar_url),
      upvotes (count),
      comments (count)
    `)
    .eq('id', id)
    .single();

  if (error) {
    toast.error(`Failed to fetch issue details: ${error.message}`);
    return { data: null, error };
  }

  let currentUserHasUpvoted = false;
  if (userId) {
    const { data: upvoteData, error: upvoteError } = await supabase
      .from('upvotes')
      .select('*', { count: 'exact' })
      .eq('issue_id', id)
      .eq('user_id', userId);
    
    if (!upvoteError && upvoteData && upvoteData.length > 0) {
      currentUserHasUpvoted = true;
    }
  }

  const formattedData = {
    ...data,
    upvotes: data.upvotes[0]?.count || 0,
    comments: data.comments[0]?.count || 0,
    currentUserHasUpvoted,
  } as unknown as IssueWithDetails;
  
  return { data: formattedData, error: null };
};

export const createIssue = async (issueData: TablesInsert<'issues'>) => {
  const { data, error } = await supabase
    .from('issues')
    .insert(issueData)
    .select()
    .single()

  if (error) {
    toast.error(`Failed to create issue: ${error.message}`)
    return { data: null, error }
  }

  toast.success('Issue reported successfully!')
  return { data, error: null }
}

// ============================================================================
// == Image & AI Functions
// ============================================================================

export const uploadIssueImage = async (file: File, userId: string) => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${userId}-${Date.now()}.${fileExt}`
  const filePath = `${fileName}`

  const { data, error } = await supabase.storage
    .from('issue_images')
    .upload(filePath, file)

  if (error) {
    toast.error(`Image upload failed: ${error.message}`)
    return { data: null, error }
  }

  const { data: urlData } = supabase.storage
    .from('issue_images')
    .getPublicUrl(data.path)

  return { data: { ...data, publicUrl: urlData.publicUrl }, error: null }
}

export const classifyImage = async (imageUrl: string) => {
  try {
    const { data, error } = await supabase.functions.invoke('classify-image', {
      body: { imageUrl },
    })
    if (error) throw error
    return { data, error: null }
  } catch (error: any) {
    toast.error('Failed to analyze image. Please select a category manually.')
    return { data: null, error }
  }
}

// ============================================================================
// == Engagement Functions (Comments & Upvotes)
// ============================================================================

export const getCommentsByIssueId = async (issueId: string): Promise<{ data: CommentWithProfile[] | null, error: any }> => {
  const { data, error } = await supabase
    .from('comments')
    .select(`*, profiles (full_name, avatar_url)`)
    .eq('issue_id', issueId)
    .order('created_at', { ascending: true });
  
  if (error) {
    toast.error(`Failed to fetch comments: ${error.message}`);
  }

  return { data: data as CommentWithProfile[], error };
};

export const addComment = async (commentData: TablesInsert<'comments'>) => {
  const { data, error } = await supabase.from('comments').insert(commentData).select().single();
  if (error) {
    toast.error(`Failed to post comment: ${error.message}`);
  }
  return { data, error };
};

export const toggleUpvote = async (issueId: string, userId: string) => {
  // Check if the user has already upvoted
  const { data: existingUpvote, error: fetchError } = await supabase
    .from('upvotes')
    .select('*')
    .eq('issue_id', issueId)
    .eq('user_id', userId)
    .single();

  if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116: row not found
    toast.error(`Upvote failed: ${fetchError.message}`);
    return { error: fetchError };
  }

  if (existingUpvote) {
    // User has upvoted, so remove it
    const { error: deleteError } = await supabase
      .from('upvotes')
      .delete()
      .match({ issue_id: issueId, user_id: userId });
    
    if (deleteError) {
      toast.error(`Failed to remove upvote: ${deleteError.message}`);
    } else {
      toast.success('Upvote removed');
    }
    return { error: deleteError };
  } else {
    // User has not upvoted, so add it
    const { error: insertError } = await supabase
      .from('upvotes')
      .insert({ issue_id: issueId, user_id: userId });

    if (insertError) {
      toast.error(`Failed to upvote: ${insertError.message}`);
    } else {
      toast.success('Issue upvoted!');
    }
    return { error: insertError };
  }
};

// ============================================================================
// == Real-time Subscription Functions
// ============================================================================

export const subscribeToAllIssues = (callback: (payload: any) => void) => {
  const channel = supabase
    .channel('public:issues')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'issues' }, payload => {
      callback(payload);
    })
    .subscribe();

  return channel;
};

export const subscribeToComments = (issueId: string, callback: (payload: any) => void) => {
  const channel = supabase
    .channel(`public:comments:issue_id=eq.${issueId}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'comments', filter: `issue_id=eq.${issueId}` }, payload => {
      callback(payload);
    })
    .subscribe();

  return channel;
};
