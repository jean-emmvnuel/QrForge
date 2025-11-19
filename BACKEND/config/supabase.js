
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://ojfycmsypalhqoiemlsi.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9qZnljbXN5cGFsaHFvaWVtbHNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1NjA1NDksImV4cCI6MjA3OTEzNjU0OX0.K-iXuaipLt6FR0jESbxbL0GHGjfadRLpfZIeAQNrQzk"
const supabase = createClient(supabaseUrl, supabaseKey)


module.exports = supabase;