-- ============================================================
-- 0008_service_role_grants.sql
-- Project Supabase baru tidak lagi memberi hak akses otomatis ke
-- tabel & fungsi yang dibuat lewat migrasi, sehingga service_role
-- menerima "permission denied for table ...".
--
-- Aplikasi ini hanya diakses dari server dengan service_role, jadi
-- hak hanya diberikan ke service_role. anon & authenticated sengaja
-- TIDAK diberi akses (RLS aktif tanpa policy tetap berlaku).
-- ============================================================

grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on function public.admin_dashboard(integer, timestamptz, timestamptz) to service_role;
grant execute on function public.admin_sales_series(text, integer) to service_role;
grant execute on function public.touch_updated_at() to service_role;

-- Tabel/fungsi yang dibuat setelah ini ikut mendapat hak yang sama.
alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
alter default privileges in schema public grant execute on functions to service_role;
