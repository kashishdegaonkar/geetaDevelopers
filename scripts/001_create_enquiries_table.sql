-- Create enquiries table
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  project_interest TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Create policies for admin access (service role only)
CREATE POLICY "Allow service role to read all enquiries"
  ON public.enquiries FOR SELECT
  USING (true);

CREATE POLICY "Allow service role to insert enquiries"
  ON public.enquiries FOR INSERT
  WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX idx_enquiries_created_at ON public.enquiries(created_at DESC);
CREATE INDEX idx_enquiries_email ON public.enquiries(email);
