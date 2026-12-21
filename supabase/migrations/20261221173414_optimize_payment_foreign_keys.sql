create index if not exists entitlements_payment_id_idx on public.entitlements(payment_id);
create index if not exists entitlements_plan_id_idx on public.entitlements(plan_id);
create index if not exists payments_plan_id_idx on public.payments(plan_id);
