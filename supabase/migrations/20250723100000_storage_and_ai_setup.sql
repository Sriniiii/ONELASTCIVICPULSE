/*
          # [Structural] Setup Storage for Issue Images
          [This migration creates a storage bucket for issue images and sets up security policies.]

          ## Query Description: [This operation creates a new storage bucket named 'issue_images' and configures Row Level Security (RLS) policies to control access. It allows public read access for displaying images and restricts write access to authenticated users. This is a non-destructive operation.]
          
          ## Metadata:
          - Schema-Category: "Structural"
          - Impact-Level: "Low"
          - Requires-Backup: false
          - Reversible: true
          
          ## Structure Details:
          - Creates bucket: storage.buckets('issue_images')
          - Creates policies on: storage.objects
          
          ## Security Implications:
          - RLS Status: Enabled
          - Policy Changes: Yes
          - Auth Requirements: Authenticated users for uploads
          
          ## Performance Impact:
          - Indexes: None
          - Triggers: None
          - Estimated Impact: Negligible performance impact.
*/

-- 1. Create a storage bucket for issue images
insert into storage.buckets (id, name, public)
values ('issue_images', 'issue_images', true)
on conflict (id) do nothing;

-- 2. Create a policy that allows public read access to all images
create policy "Public read access for issue images"
on storage.objects for select
using ( bucket_id = 'issue_images' );

-- 3. Create a policy that allows authenticated users to upload images
create policy "Authenticated users can upload issue images"
on storage.objects for insert
to authenticated
with check ( bucket_id = 'issue_images' );

-- 4. Create a policy that allows users to update their own images
create policy "Users can update their own images"
on storage.objects for update
to authenticated
using ( auth.uid() = owner );

-- 5. Create a policy that allows users to delete their own images
create policy "Users can delete their own images"
on storage.objects for delete
to authenticated
using ( auth.uid() = owner );
