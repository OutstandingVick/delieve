'use server';

import { createClient } from '@/lib/supabase/server'; // You'll need to set up this helper
import { revalidatePath } from 'next/cache';

// Define the shape of your form data
type DeliverableInput = {
  clientId: string;
  title: string;
  dueDate: string;
};

export async function addDeliverable(formData: DeliverableInput) {
  const supabase = createClient();

  // 1. Get the current user
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  // 2. Insert into Supabase
  const { error } = await supabase.from('deliverables').insert({
    client_id: formData.clientId,
    user_id: user.id, // RLS policy relies on this
    title: formData.title,
    due_date: formData.dueDate,
    status: 'Not Started',
  });

  if (error) {
    console.error(error);
    throw new Error('Failed to add deliverable');
  }

  // 3. Refresh the cache so the UI updates
  revalidatePath('/dashboard');
}
