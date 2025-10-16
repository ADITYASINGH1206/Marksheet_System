
CREATE TABLE public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  roll_number TEXT NOT NULL UNIQUE,
  english_marks INTEGER CHECK (english_marks >= 0 AND english_marks <= 100),
  math_marks INTEGER CHECK (math_marks >= 0 AND math_marks <= 100),
  science_marks INTEGER CHECK (science_marks >= 0 AND science_marks <= 100),
  social_studies_marks INTEGER CHECK (social_studies_marks >= 0 AND social_studies_marks <= 100),
  computer_marks INTEGER CHECK (computer_marks >= 0 AND computer_marks <= 100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;


CREATE POLICY "Allow public read access"
ON public.students
FOR SELECT
USING (true);


CREATE POLICY "Allow public insert access"
ON public.students
FOR INSERT
WITH CHECK (true);


CREATE POLICY "Allow public update access"
ON public.students
FOR UPDATE
USING (true);


CREATE POLICY "Allow public delete access"
ON public.students
FOR DELETE
USING (true);


CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;


CREATE TRIGGER update_students_updated_at
BEFORE UPDATE ON public.students
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();