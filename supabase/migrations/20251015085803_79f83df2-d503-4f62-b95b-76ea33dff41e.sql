
ALTER TABLE public.students 
  RENAME COLUMN english_marks TO maths_marks;

ALTER TABLE public.students 
  RENAME COLUMN math_marks TO dbms_marks;

ALTER TABLE public.students 
  RENAME COLUMN science_marks TO os_marks;

ALTER TABLE public.students 
  RENAME COLUMN social_studies_marks TO daa_marks;

ALTER TABLE public.students 
  RENAME COLUMN computer_marks TO network_marks;