-- Create leads table for storing contact form submissions
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to insert leads (for contact form submissions)
CREATE POLICY "Allow anonymous insert" ON public.leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to read all leads (for admin dashboard)
CREATE POLICY "Allow authenticated read" ON public.leads
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users to delete leads (for admin dashboard)
CREATE POLICY "Allow authenticated delete" ON public.leads
  FOR DELETE
  TO authenticated
  USING (true);
