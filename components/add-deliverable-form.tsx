'use client';

import { useState } from 'react';
import { addDeliverable } from '@/app/actions';

export default function AddDeliverableForm({ clientId }: { clientId: string }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDeliverable({ clientId, title, dueDate });
    setTitle('');
    setDueDate('');
    // Optionally trigger a toast notification here
  };

  return (
    <form onSubmit={handleSubmit} className='flex gap-2'>
      <input
        type='text'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder='New deliverable...'
        className='border p-2 rounded'
        required
      />
      <input
        type='date'
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className='border p-2 rounded'
        required
      />
      <button type='submit' className='bg-blue-600 text-white p-2 rounded'>
        Add
      </button>
    </form>
  );
}
