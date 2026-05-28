import { createClient } from '@supabase/supabase-js';

// Initialize connection using our secret environment variables
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export async function POST(request) {
  try {
    const { fullName, email, stateOfResidence } = await request.json();

    // 1. Double check values aren't empty
    if (!fullName || !email || !stateOfResidence) {
      return new Response(JSON.stringify({ error: 'All fields are required.' }), { status: 400 });
    }

    // 2. Insert user payload safely into our cloud table
    const { data, error } = await supabase
      .from('signatures')
      .insert([{ full_name: fullName, email, state_of_residence: stateOfResidence }]);

    // 3. Handle duplicates or unexpected errors gracefully
    if (error) {
      if (error.code === '23505') { // PostgreSQL code for duplicate unique value
        return new Response(JSON.stringify({ error: 'This email has already signed the petition.' }), { status: 400 });
      }
      return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Server configuration error' }), { status: 500 });
  }
}