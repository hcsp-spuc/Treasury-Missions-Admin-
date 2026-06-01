const { createClient } = supabase;

// Super-Admin Treasury DB — users table
const db = createClient(
  'https://sdutjkcoxogtjqqgqlxf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkdXRqa2NveG9ndGpxcWdxbHhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzMTY3NTMsImV4cCI6MjA5NTg5Mjc1M30.6PaWS2ODNMrBQQSC4T93LZdXDKerPc1FAXD9sD3Mkpc'
);

// Treasury DB — missions, tithes, offerings, etc.
const dbData = createClient(
  'https://uuxzqpppblrwamevdbbl.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV1eHpxcHBwYmxyd2FtZXZkYmJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzMTY0MTUsImV4cCI6MjA5NTg5MjQxNX0.5krTDKSbqZE_4Tq5HztObDcqMASTltg_lNGZzK33dLQ'
);
