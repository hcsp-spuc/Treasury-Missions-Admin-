const { createClient } = supabase;

// Missions DB (Supabase project "Treasury Datas") — everything this site uses:
// mission accounts (users), missions, districts, churches, tithes, offerings.
// Mission/conference sites must never connect to the Union DB.
const dbData = createClient(
  'https://uuxzqpppblrwamevdbbl.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV1eHpxcHBwYmxyd2FtZXZkYmJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzMTY0MTUsImV4cCI6MjA5NTg5MjQxNX0.5krTDKSbqZE_4Tq5HztObDcqMASTltg_lNGZzK33dLQ'
);

// Mission accounts (users table) now live in the same Missions DB.
const db = dbData;
