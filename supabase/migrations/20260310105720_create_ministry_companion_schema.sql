/*
  # Ministry Companion Database Schema

  1. New Tables
    - `user_profiles`
      - `id` (uuid, references auth.users)
      - `name` (text)
      - `created_at` (timestamp)
      - Stores additional user profile information
    
    - `ministry_logs`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `date` (date)
      - `hours` (integer)
      - `minutes` (integer)
      - `notes` (text, optional)
      - `created_at` (timestamp)
      - Tracks ministry time entries
    
    - `return_visits`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `name` (text)
      - `location` (text, optional)
      - `topic` (text)
      - `notes` (text, optional)
      - `next_visit_date` (date, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
      - Tracks return visits with individuals
    
    - `bible_studies`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `student_name` (text)
      - `publication` (text)
      - `current_lesson` (text)
      - `notes` (text, optional)
      - `next_study_date` (date, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
      - Tracks Bible studies with students

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
    - Users can only access their own ministry records
*/

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create ministry_logs table
CREATE TABLE IF NOT EXISTS ministry_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  date date NOT NULL,
  hours integer NOT NULL DEFAULT 0,
  minutes integer NOT NULL DEFAULT 0,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ministry_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own ministry logs"
  ON ministry_logs FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own ministry logs"
  ON ministry_logs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own ministry logs"
  ON ministry_logs FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own ministry logs"
  ON ministry_logs FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create return_visits table
CREATE TABLE IF NOT EXISTS return_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  location text DEFAULT '',
  topic text NOT NULL,
  notes text DEFAULT '',
  next_visit_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE return_visits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own return visits"
  ON return_visits FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own return visits"
  ON return_visits FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own return visits"
  ON return_visits FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own return visits"
  ON return_visits FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create bible_studies table
CREATE TABLE IF NOT EXISTS bible_studies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  student_name text NOT NULL,
  publication text NOT NULL,
  current_lesson text NOT NULL,
  notes text DEFAULT '',
  next_study_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE bible_studies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own bible studies"
  ON bible_studies FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own bible studies"
  ON bible_studies FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bible studies"
  ON bible_studies FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own bible studies"
  ON bible_studies FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS ministry_logs_user_id_date_idx ON ministry_logs(user_id, date DESC);
CREATE INDEX IF NOT EXISTS return_visits_user_id_next_visit_idx ON return_visits(user_id, next_visit_date);
CREATE INDEX IF NOT EXISTS bible_studies_user_id_next_study_idx ON bible_studies(user_id, next_study_date);