import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zwrwakuacvjhkptfzfup.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3cndha3VhY3ZqaGtwdGZ6ZnVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxNTMwNTEsImV4cCI6MjEwMDcyOTA1MX0.-9HYrVsOwdng-8hsesJ-JHnKMzTOYG_7soV9xIFQPvE";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);