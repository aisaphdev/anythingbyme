'use server';

import sql from '@/app/api/utils/sql';

export async function joinWaitlist(formData: { name: string; email: string }) {
  try {
    const { name, email } = formData;

    if (!name || !email) {
      return { error: 'Name and email are required' };
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { error: 'Invalid email address' };
    }

    // Check if duplicate
    const existing = await sql`
      SELECT id FROM waitlist WHERE email = ${email}
    `;

    if (existing.length > 0) {
      return { error: 'You are already on the waitlist!' };
    }

    // Insert
    await sql`
      INSERT INTO waitlist (name, email)
      VALUES (${name}, ${email})
    `;

    return { success: true };
  } catch (error) {
    console.error('Waitlist error:', error);
    return { error: 'Something went wrong. Please try again.' };
  }
}

export async function getWaitlist() {
  try {
    const entries = await sql`
      SELECT * FROM waitlist ORDER BY created_at DESC
    `;
    return entries;
  } catch (error) {
    console.error('Get waitlist error:', error);
    return [];
  }
}
