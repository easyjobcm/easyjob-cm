-- Migration : remplacement sur une période déjà commencée (lot 17d-4c)
-- Date : 2026-11-27 (date de rédaction ; l'horodatage ordonne seulement)
-- Tables affectées :
--   replacement_cycles (nature du cycle, contrat source, trace du montant) ;
--   replacement_cycle_days (nouvelle : journées figées à l'ouverture,
--     fermée aux sessions et aux écritures de la clé service) ;
--   replacement_cycle_sources (clé primaire : mission × désistement) ;
--   replacement_open_refusals (nouvelle : remplacement non ouvert, montant
--     nul après arrondi ; fermée aux sessions et à la clé service) ;
--   fonctions reprises : protect_replacement_cycle_writes,
--     replacement_cycle_ranges, replacement_cycle_remaining,
--     replacement_candidate_blocker, replacement_cycle_on_withdrawal,
--     replacement_cycles_on_company_cancellation, request_candidate_cancellation,
--     selection_prepare, sync_job_positions_filled, company_job_applicants,
--     job_replacement_cycles, company_replacement_cycles (type de retour),
--     replacement_cycle_alert, replacement_email_render.
--
-- Décisions (docs/product/DECISIONS.md) : ANN-19 (`[UV]` 2026-11-25, puis
-- `[UV]` 2026-11-27 : modalités de 17d-4c validées, dont l'arrondi au franc
-- inférieur du seul contrat du remplaçant) ; ANN-14 (seuils, destinataires,
-- confirmation, contrôles) ; ANN-20 ; ANN-22 ; ANN-08 (dates entières) ;
-- MNT-01 (montant entier figé au contrat) ; MNT-06 (formule, information
-- inchangée) ; MNT-12 et MNT-13 non touchés (aucun paiement, frais,
-- remboursement ni arrondi d'un versement). Arbitrages du §60.2 validés
-- (`[UV]` 2026-11-27) : 1. montant nul → aucun cycle, raison tracée,
-- entreprise informée ; 2. remplaçant sortant avant son début → nouveau
-- cycle sur son contrat (contrat source), filiation conservée ; 3. ANN-20
-- limité aux journées abandonnées, dans les cycles qui remplacent ces
-- engagements (filiation comprise).
--
--   1. Déclencheur : désistement enregistré (request_candidate_cancellation)
--      du candidat sélectionné sur une période complète déjà commencée (une
--      journée de sa mission a commencé, est confirmée, ou son début est
--      passé : complément exact du refus de 17d-4a). Le candidat peut garder
--      certaines journées. Aucune autre origine (interruption, absence,
--      suspension, entreprise, support) ; journées au choix et période non
--      commencée hors de ce lot (désistement partiel avant le début : aucun
--      cycle). Arbitrage 2 : le remplaçant sélectionné par un cycle
--      « remaining_days » ouvre un nouveau cycle quand il se désiste, même
--      avant le début de son propre contrat (désistement total ou partiel),
--      avec les mêmes journées admissibles et seuils ; parent_cycle_id garde
--      la filiation ; aucun cycle existant n'est prolongé ni rouvert.
--   2. Journées retenues à l'ouverture : celles de CE désistement, futures,
--      non commencées, non annulées par l'entreprise (journée ou date
--      entière) et dont le début est à au moins 4 h (limite incluse). Une
--      journée exclue (trop proche, date annulée) ne bloque pas les autres ;
--      l'exclusion est tracée dans le journal. Aucune journée admissible :
--      aucun cycle. Ensemble figé (replacement_cycle_days) : aucun retrait ni
--      ajout ensuite, aucune prolongation.
--   3. Fenêtre : début de la première journée retenue ; fermeture à H−2 de
--      cette journée (contraintes existantes du cycle).
--   4. Contrat du remplaçant : journées figées, horaires lus dans le contrat
--      source (contract_data.days), montant =
--        floor(montant du contrat source × minutes prévues des journées
--              retenues ÷ minutes prévues de toute la période du contrat
--              source)
--      arrondi UNE fois, sur le total, au franc inférieur. Trace conservée
--      sur le cycle (montant source, minutes, valeur exacte, arrondi) et
--      contrôlée par contrainte. Contrat, travail confirmé et montant
--      reconnu du premier candidat inchangés. Toutes les journées du
--      contrat source reprises : montant conservé (rapport 1). Montant nul
--      après arrondi (arbitrage 1) : aucun cycle ni contrat à 0, aucune
--      borne minimale ; replacement_open_refusals trace la raison et le
--      calcul, l'entreprise est informée une fois ; le désistement reste.
--   5. Capacité par journée : places du cycle (une par désistement) bornées,
--      pour chaque journée figée, par les places de l'offre moins les
--      engagements encore actifs ce jour-là (journées annulées exclues). La
--      candidature du premier candidat reste « selected » et compte toujours
--      dans positions_filled ; le remplaçant n'y est pas ajouté (aucun
--      double comptage de la place). Contrôles sous le verrou exclusif de
--      l'offre (contract_select_core), y compris en concurrence.
--   6. Plusieurs désistements : un cycle par désistement et par mission
--      (clé unique), chacun avec ses journées, son contrat source et son
--      montant ; jamais mélangés.
--   7. Annulation ultérieure par l'entreprise d'une date figée : règle de
--      17d-4a (places neutralisées, cycle fermé, même transaction) ; une
--      date annulée hors de l'ensemble ne touche pas le cycle ; l'ensemble
--      n'est jamais réécrit. selection_prepare refuse toujours une date
--      annulée (date_cancelled).
--   8. Réutilisés sans changement de règle : confirmation explicite liée au
--      cycle, contrôles revérifiés à « Signer et sélectionner » (ANN-14),
--      candidat à l'origine du désistement exclu (ANN-20 : dates qu'il a
--      abandonnées dans les engagements remplacés par le cycle et ses
--      ancêtres, arbitrage 3 ; aucune exclusion générale de l'offre), avis
--      et e-mails (ANN-21, ANN-22), temps réel.
--
-- Rollback :
--   recréer depuis 20261128120000 : protect_replacement_cycle_writes,
--     replacement_cycle_ranges, replacement_cycle_remaining,
--     replacement_candidate_blocker, replacement_cycle_on_withdrawal,
--     replacement_cycles_on_company_cancellation, request_candidate_cancellation,
--     selection_prepare, company_job_applicants, job_replacement_cycles et
--     company_replacement_cycles (drop puis create, type de retour) ;
--   depuis 20261129120000 : replacement_cycle_alert, replacement_email_render ;
--   depuis 20261113120000 : sync_job_positions_filled ;
--   drop function public.replacement_cycle_on_started_withdrawal(uuid, uuid),
--     public.replacement_day_occupancy(uuid, date),
--     public.replacement_cycle_days_json(uuid),
--     public.replacement_cycle_lineage(uuid) ;
--   drop table public.replacement_open_refusals, public.replacement_cycle_days ;
--   drop index replacement_cycles_remaining_key ; recréer
--     replacement_cycles_scope_key sans clause where ;
--   replacement_cycle_sources : clé primaire (mission_id) ;
--   alter table public.replacement_cycles drop constraint
--     replacement_cycles_kind_chk, drop column kind, source_mission_id,
--     source_cancellation_id, source_application_id, source_contract_id,
--     source_pay, minutes_replaced, minutes_total, pay_exact, contract_pay,
--     pay_rounding, parent_cycle_id.

-- ════════════════════════════════════════════════════════════════════
-- 1. Nature du cycle, contrat source et trace du montant
-- ════════════════════════════════════════════════════════════════════
-- Sources : aucune cascade (un contrat, une mission ou une candidature
-- source ne supprime jamais un cycle ni le contrat d'un remplaçant). Le
-- cycle ne disparaît qu'avec son offre (job_id) ; contrôle différé à la fin
-- de la transaction, pour une suppression d'offre complète.
alter table public.replacement_cycles
  add column if not exists kind text not null default 'scope',
  add column if not exists source_mission_id uuid
    references public.missions(id) deferrable initially deferred,
  add column if not exists source_cancellation_id uuid
    references public.candidate_cancellations(id) deferrable initially deferred,
  add column if not exists source_application_id uuid
    references public.job_applications(id) deferrable initially deferred,
  add column if not exists source_contract_id uuid
    references public.contracts(id) deferrable initially deferred,
  add column if not exists source_pay integer,
  add column if not exists minutes_replaced integer,
  add column if not exists minutes_total integer,
  add column if not exists pay_exact numeric,
  add column if not exists contract_pay integer,
  add column if not exists pay_rounding text,
  -- Filiation (ANN-19, arbitrage 2 `[UV]` 2026-11-27) : cycle par lequel la
  -- candidature source avait été sélectionnée (remplaçant sortant), sinon
  -- null. Jamais réécrite.
  add column if not exists parent_cycle_id uuid
    references public.replacement_cycles(id) deferrable initially deferred;

alter table public.replacement_cycles drop constraint if exists replacement_cycles_kind_chk;
alter table public.replacement_cycles add constraint replacement_cycles_kind_chk check (
  (kind = 'scope'
   and (source_mission_id, source_cancellation_id, source_application_id, source_contract_id) is not distinct from
       (null::uuid, null::uuid, null::uuid, null::uuid)
   and (source_pay, minutes_replaced, minutes_total, contract_pay) is not distinct from
       (null::integer, null::integer, null::integer, null::integer)
   and pay_exact is null and pay_rounding is null and parent_cycle_id is null)
  or (kind = 'remaining_days'
      and job_day_id is null and places_released = 1
      and source_mission_id is not null and source_cancellation_id is not null
      and source_application_id is not null and source_contract_id is not null
      and source_pay > 0 and minutes_total > 0
      and minutes_replaced > 0 and minutes_replaced <= minutes_total
      -- ANN-19 (`[UV]` 2026-11-27) : un seul arrondi, sur le total, au franc inférieur.
      and pay_exact = round(source_pay::numeric * minutes_replaced / minutes_total, 6)
      and contract_pay = floor(source_pay::numeric * minutes_replaced / minutes_total)
      and contract_pay >= 1
      and pay_rounding = 'floor_total_once'));

comment on column public.replacement_cycles.kind is
  'Lot 17d-4c : « scope » (17d-4a : journée au choix ou période avant son début) ou « remaining_days » (ANN-19 : journées abandonnées d''une période commencée, figées dans replacement_cycle_days).';
comment on column public.replacement_cycles.contract_pay is
  'Lot 17d-4c (ANN-19, `[UV]` 2026-11-27) : montant du contrat du remplaçant = floor(source_pay × minutes_replaced ÷ minutes_total), arrondi une seule fois sur le total. Ne s''applique à aucun règlement partiel ni versement.';

-- 17d-4a : un cycle par portée (offre ou journée). 17d-4c : un cycle par
-- désistement et par mission source.
drop index if exists public.replacement_cycles_scope_key;
create unique index replacement_cycles_scope_key
  on public.replacement_cycles (job_id, coalesce(job_day_id, '00000000-0000-0000-0000-000000000000'::uuid))
  where kind = 'scope';
create unique index if not exists replacement_cycles_remaining_key
  on public.replacement_cycles (source_cancellation_id, source_mission_id)
  where kind = 'remaining_days';
create index if not exists idx_replacement_cycles_source_mission
  on public.replacement_cycles (source_mission_id) where source_mission_id is not null;
create index if not exists idx_replacement_cycles_parent
  on public.replacement_cycles (parent_cycle_id) where parent_cycle_id is not null;
comment on column public.replacement_cycles.parent_cycle_id is
  'Lot 17d-4c (ANN-19, arbitrage 2 `[UV]` 2026-11-27) : cycle par lequel le remplaçant sortant avait été sélectionné (filiation des remplacements successifs des mêmes engagements ; ANN-20 suit cette filiation).';

-- Une même mission peut être la source de plusieurs désistements successifs
-- (période commencée : journées abandonnées en plusieurs fois).
alter table public.replacement_cycle_sources drop constraint if exists replacement_cycle_sources_pkey;
alter table public.replacement_cycle_sources add primary key (mission_id, cancellation_id);

-- Journées figées d'un cycle « remaining_days » : horaires du contrat source,
-- début et fin de la journée de mission abandonnée.
create table if not exists public.replacement_cycle_days (
  cycle_id uuid not null references public.replacement_cycles(id) on delete cascade,
  source_mission_day_id uuid not null references public.mission_days(id) on delete cascade,
  -- Ligne immuable : jamais remise à null, supprimée avec l'offre.
  job_day_id uuid references public.job_days(id) on delete cascade,
  day_date date not null,
  start_time time not null,
  end_time time not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  planned_minutes integer not null check (planned_minutes > 0),
  created_at timestamptz not null default now(),
  primary key (cycle_id, source_mission_day_id),
  constraint replacement_cycle_days_date_key unique (cycle_id, day_date),
  constraint replacement_cycle_days_range_chk check (ends_at > starts_at)
);
create index if not exists idx_replacement_cycle_days_date on public.replacement_cycle_days (day_date);

alter table public.replacement_cycle_days enable row level security;
revoke all on table public.replacement_cycle_days from public, anon, authenticated;
revoke insert, update, delete, truncate, references, trigger on table public.replacement_cycle_days from service_role;

-- Arbitrage 1 (`[UV]` 2026-11-27) : désistement dont le montant du contrat
-- de remplacement serait nul après l'arrondi au franc inférieur. Aucun cycle,
-- aucun contrat à 0 ; la raison et le calcul sont tracés ici, une fois par
-- désistement et mission source. Aucun montant minimum.
create table if not exists public.replacement_open_refusals (
  cancellation_id uuid not null
    references public.candidate_cancellations(id) deferrable initially deferred,
  mission_id uuid not null references public.missions(id) deferrable initially deferred,
  job_id uuid not null references public.jobs(id) on delete cascade,
  company_id uuid not null,
  source_contract_id uuid references public.contracts(id) deferrable initially deferred,
  parent_cycle_id uuid references public.replacement_cycles(id) deferrable initially deferred,
  reason text not null check (reason in ('zero_amount')),
  detail jsonb not null,
  created_at timestamptz not null default now(),
  primary key (cancellation_id, mission_id)
);
create index if not exists idx_replacement_open_refusals_job on public.replacement_open_refusals (job_id);
alter table public.replacement_open_refusals enable row level security;
revoke all on table public.replacement_open_refusals from public, anon, authenticated;
revoke insert, update, delete, truncate, references, trigger on table public.replacement_open_refusals from service_role;
comment on table public.replacement_open_refusals is
  'Lot 17d-4c (ANN-19, arbitrage 1 `[UV]` 2026-11-27) : remplacement non ouvert car le montant serait nul après arrondi ; désistement conservé, entreprise informée.';

-- Reprise de 20261128120000 : colonnes de 17d-4c immuables.
create or replace function public.protect_replacement_cycle_writes()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('anon', 'authenticated', 'service_role') then
    raise exception '%: written by the database only', tg_table_name using errcode = '42501';
  end if;
  if tg_op = 'UPDATE' and pg_trigger_depth() > 1
     and tg_table_name not in ('replacement_cycles', 'replacement_cycle_days', 'replacement_open_refusals') then
    return new;
  end if;
  if tg_op = 'UPDATE' and tg_table_name <> 'replacement_cycles' then
    raise exception '%: rows are immutable', tg_table_name using errcode = '42501';
  end if;
  if tg_op = 'UPDATE' then
    if (new.job_id, new.job_day_id, new.company_id, new.starts_at, new.closes_at, new.opened_at)
       is distinct from
       (old.job_id, old.job_day_id, old.company_id, old.starts_at, old.closes_at, old.opened_at)
       -- Lot 17d-4c : nature, contrat source et trace du montant figés.
       or (new.kind, new.source_mission_id, new.source_cancellation_id, new.source_application_id,
           new.source_contract_id, new.source_pay, new.minutes_replaced, new.minutes_total,
           new.pay_exact, new.contract_pay, new.pay_rounding, new.parent_cycle_id)
          is distinct from
          (old.kind, old.source_mission_id, old.source_cancellation_id, old.source_application_id,
           old.source_contract_id, old.source_pay, old.minutes_replaced, old.minutes_total,
           old.pay_exact, old.contract_pay, old.pay_rounding, old.parent_cycle_id)
       or new.places_released < old.places_released
       or new.places_filled < old.places_filled
       or new.places_cancelled < old.places_cancelled
       -- Une annulation enregistrée ne se lève jamais.
       or (old.cancelled_at is not null
           and (new.cancelled_at, new.company_cancellation_id)
               is distinct from (old.cancelled_at, old.company_cancellation_id)) then
      raise exception 'replacement_cycles: window and history are immutable' using errcode = '42501';
    end if;
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end;
$$;
revoke all on function public.protect_replacement_cycle_writes() from public, anon, authenticated, service_role;

drop trigger if exists trg_protect_replacement_cycle_days on public.replacement_cycle_days;
create trigger trg_protect_replacement_cycle_days
  before insert or update or delete on public.replacement_cycle_days
  for each row execute function public.protect_replacement_cycle_writes();
drop trigger if exists trg_protect_replacement_open_refusals on public.replacement_open_refusals;
create trigger trg_protect_replacement_open_refusals
  before insert or update or delete on public.replacement_open_refusals
  for each row execute function public.protect_replacement_cycle_writes();

-- ════════════════════════════════════════════════════════════════════
-- 2. Outils : journées figées, occupation d'une date, plages, places
-- ════════════════════════════════════════════════════════════════════
-- Journées figées (lecture publique des seuls champs d'horaire).
create or replace function public.replacement_cycle_days_json(p_cycle_id uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_agg(jsonb_build_object(
           'date', d.day_date, 'start_time', d.start_time, 'end_time', d.end_time,
           'starts_at', d.starts_at, 'ends_at', d.ends_at, 'planned_minutes', d.planned_minutes)
         order by d.starts_at)
  from public.replacement_cycle_days d where d.cycle_id = p_cycle_id;
$$;
revoke all on function public.replacement_cycle_days_json(uuid) from public, anon, authenticated, service_role;

-- Engagements encore actifs d'une offre à une date : journée de mission non
-- annulée (candidat, entreprise ou support) d'une mission en cours dont la
-- sélection tient. Une journée abandonnée ne consomme plus la place de ce
-- jour ; le contrat historique, lui, reste inchangé.
create or replace function public.replacement_day_occupancy(p_job_id uuid, p_date date)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::integer
  from public.mission_days d
  join public.missions m on m.id = d.mission_id
  join public.job_applications a on a.id = m.application_id
  where m.job_id = p_job_id
    and d.scheduled_date = p_date
    and a.status = 'selected'
    and coalesce(m.status::text, 'pending') not in ('cancelled', 'no_show')
    and public.mission_day_cancelled_by(d.id) is null;
$$;
revoke all on function public.replacement_day_occupancy(uuid, date) from public, anon, authenticated, service_role;

-- Reprise de 20261128120000 : journées figées d'un cycle « remaining_days ».
create or replace function public.replacement_cycle_ranges(p_cycle public.replacement_cycles)
returns tstzrange[]
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when p_cycle.kind = 'remaining_days' then
      (select array_agg(tstzrange(d.starts_at, d.ends_at) order by d.starts_at)
       from public.replacement_cycle_days d where d.cycle_id = p_cycle.id)
    when p_cycle.job_day_id is not null then
      (select array[tstzrange(d.starts_at, d.ends_at)] from public.job_days d where d.id = p_cycle.job_day_id)
    else
      (select array_agg(tstzrange(e.starts_at, e.ends_at) order by e.starts_at)
       from public.job_effective_days(p_cycle.job_id) e)
  end;
$$;
revoke all on function public.replacement_cycle_ranges(public.replacement_cycles) from public, anon, authenticated, service_role;

-- Reprise de 20261128120000 : « remaining_days » → places du cycle bornées,
-- pour chaque journée figée, par les places de l'offre moins les
-- engagements encore actifs ce jour-là.
create or replace function public.replacement_cycle_remaining(p_cycle public.replacement_cycles)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when p_cycle.cancelled_at is not null then 0
    when p_cycle.kind = 'remaining_days' then greatest(0, least(
      p_cycle.places_released - p_cycle.places_filled - p_cycle.places_cancelled,
      coalesce((select min(coalesce(j.positions_available, 1)
                           - public.replacement_day_occupancy(p_cycle.job_id, d.day_date))
                from public.replacement_cycle_days d
                join public.jobs j on j.id = p_cycle.job_id
                where d.cycle_id = p_cycle.id), 0)))
    else greatest(0, least(
      p_cycle.places_released - p_cycle.places_filled - p_cycle.places_cancelled,
      case when p_cycle.job_day_id is not null then
        (select coalesce(d.positions_available, 1) - d.positions_filled
         from public.job_days d where d.id = p_cycle.job_day_id)
      else
        (select coalesce(j.positions_available, 1) - coalesce(j.positions_filled, 0)
         from public.jobs j where j.id = p_cycle.job_id)
      end)) end;
$$;
revoke all on function public.replacement_cycle_remaining(public.replacement_cycles) from public, anon, authenticated, service_role;

-- Filiation d'un cycle : lui-même puis ses ancêtres (parent_cycle_id),
-- profondeur bornée par prudence (une chaîne réelle reste courte).
create or replace function public.replacement_cycle_lineage(p_cycle_id uuid)
returns table (cycle_id uuid, depth integer)
language sql
stable
security definer
set search_path = ''
as $$
  with recursive l(cycle_id, parent, depth) as (
    select c.id, c.parent_cycle_id, 0 from public.replacement_cycles c where c.id = p_cycle_id
    union all
    select c.id, c.parent_cycle_id, l.depth + 1
    from l join public.replacement_cycles c on c.id = l.parent
    where l.depth < 64
  )
  select l.cycle_id, l.depth from l;
$$;
revoke all on function public.replacement_cycle_lineage(uuid) from public, anon, authenticated, service_role;

-- Reprise de 20261128120000. Ajouts 17d-4c (cycle « remaining_days ») :
-- ANN-20 couvre les dates figées que le candidat a lui-même abandonnées dans
-- les engagements que ce cycle remplace, filiation comprise (arbitrage 3,
-- `[UV]` 2026-11-27) ; « déjà sélectionné » = engagement encore actif sur
-- l'une de ces dates (et non sur toute l'offre).
create or replace function public.replacement_candidate_blocker(
  p_candidate_id uuid, p_cycle public.replacement_cycles)
returns text
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_profile public.candidate_profiles;
  v_active boolean;
  v_verified boolean;
  v_cni text;
  v_ranges tstzrange[];
begin
  select * into v_profile from public.candidate_profiles cp where cp.id = p_candidate_id;
  if not found then
    return 'profile_not_found';
  end if;
  select u.is_active, u.is_verified into v_active, v_verified
  from public.users u where u.id = v_profile.user_id;
  if v_active is false then
    return 'account_suspended';
  end if;
  -- ANN-20 : journées abandonnées par ce candidat (désistement enregistré).
  -- Cycle « scope » (17d-4a) : contrôle d'origine, sur la portée.
  if (p_cycle.kind = 'scope'
      and exists (select 1 from public.job_applications a
                  join public.missions m on m.application_id = a.id
                  where a.candidate_id = p_candidate_id
                    and a.replacement_cycle_id is null
                    and public.replacement_scope_matches(p_cycle, a.job_id, a.job_day_id)
                    and a.status = 'withdrawn' and m.cancelled_by = 'candidate'))
     or exists (select 1 from public.replacement_cycle_sources s
                where s.cycle_id = p_cycle.id and s.candidate_id = p_candidate_id)
     -- Lot 17d-4c, arbitrage 3 (`[UV]` 2026-11-27) : exclusion limitée aux
     -- journées abandonnées, dans les cycles qui remplacent ces engagements.
     -- Engagements remplacés = missions sources du cycle et de ses ancêtres
     -- (filiation parent_cycle_id) ; le candidat est exclu si l'une de ses
     -- journées abandonnées dans ces engagements est une date figée du
     -- cycle. Aucune exclusion générale de l'offre : un autre engagement
     -- (autre filiation) ou d'autres dates ne sont pas concernés.
     or (p_cycle.kind = 'remaining_days'
         and exists (select 1 from public.candidate_cancellation_days cd
                     join public.mission_days d on d.id = cd.mission_day_id
                     join public.missions m on m.id = cd.mission_id
                     where m.candidate_id = p_candidate_id
                       and cd.mission_id in (
                         select s.mission_id from public.replacement_cycle_sources s
                         where s.cycle_id in (select l.cycle_id
                                              from public.replacement_cycle_lineage(p_cycle.id) l))
                       and d.scheduled_date in (select x.day_date from public.replacement_cycle_days x
                                                where x.cycle_id = p_cycle.id))) then
    return 'replacement_own_withdrawal';
  end if;
  if p_cycle.kind = 'remaining_days' then
    if exists (select 1 from public.mission_days d
               join public.missions m on m.id = d.mission_id
               join public.job_applications a on a.id = m.application_id
               where m.candidate_id = p_candidate_id and m.job_id = p_cycle.job_id
                 and a.status in ('selected', 'no_show')
                 and public.mission_day_cancelled_by(d.id) is null
                 and d.scheduled_date in (select x.day_date from public.replacement_cycle_days x
                                          where x.cycle_id = p_cycle.id)) then
      return 'already_selected';
    end if;
  elsif exists (select 1 from public.job_applications a
                where a.candidate_id = p_candidate_id
                  and public.replacement_scope_matches(p_cycle, a.job_id, a.job_day_id)
                  and a.status in ('selected', 'no_show')) then
    return 'already_selected';
  end if;
  if v_profile.onboarding_status is distinct from 'completed' then
    return 'onboarding_incomplete';
  end if;
  if v_profile.profile_completion_pct < 60 then
    return 'profile_incomplete';
  end if;
  v_cni := public.candidate_cni_state(v_profile, now());
  if v_cni in ('expired', 'renewal_pending', 'renewal_rejected') then
    return 'cni_expired';
  end if;
  if not coalesce(v_verified, false) or v_cni <> 'valid' then
    return 'profile_not_verified';
  end if;
  if public.candidate_document_blocker(v_profile, p_cycle.job_id) is not null then
    return 'document_requirement';
  end if;
  v_ranges := public.replacement_cycle_ranges(p_cycle);
  if v_ranges is null then
    return 'job_days_missing';
  end if;
  if cardinality(public.candidate_schedule_conflicts(v_profile.id, v_ranges)) > 0 then
    return 'schedule_conflict';
  end if;
  return null;
end;
$$;
revoke all on function public.replacement_candidate_blocker(uuid, public.replacement_cycles) from public, anon, authenticated, service_role;

-- ════════════════════════════════════════════════════════════════════
-- 3. Ouverture depuis un désistement sur une période commencée
-- ════════════════════════════════════════════════════════════════════
-- Appelée par request_candidate_cancellation, dans sa transaction, pour
-- chaque mission du désistement qui n'est pas entièrement libérée.
create or replace function public.replacement_cycle_on_started_withdrawal(
  p_cancellation_id uuid, p_mission_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_mission public.missions;
  v_app public.job_applications;
  v_job public.jobs;
  v_contract public.contracts;
  v_pay integer;
  v_total integer;
  v_replaced integer;
  v_exact numeric;
  v_amount numeric;
  v_first timestamptz;
  v_count integer;
  v_days jsonb;
  v_excluded jsonb;
  v_cycle public.replacement_cycles;
  v_parent public.replacement_cycles;
  v_successor boolean := false;
  v_company_user uuid;
  v_dates_fr text;
  v_dates_en text;
  v_rows integer;
begin
  select m.* into v_mission from public.missions m where m.id = p_mission_id;
  if not found then
    return null;
  end if;
  select a.* into v_app from public.job_applications a where a.id = v_mission.application_id;
  if not found or v_app.job_day_id is not null then
    return null;
  end if;
  -- Arbitrage 2 (`[UV]` 2026-11-27) : remplaçant sélectionné par un cycle
  -- « remaining_days » (son contrat couvre des journées d'une période déjà
  -- commencée) qui se désiste, même avant le début de son propre contrat.
  if v_app.replacement_cycle_id is not null then
    select c.* into v_parent from public.replacement_cycles c where c.id = v_app.replacement_cycle_id;
    v_successor := found and v_parent.kind = 'remaining_days';
  end if;
  -- Sélection toujours tenue ; ou remplaçant sortant entièrement désisté
  -- (candidature « withdrawn » par CE désistement).
  if not (v_app.status = 'selected'
          or (v_successor and v_app.status = 'withdrawn' and v_mission.cancelled_by = 'candidate')) then
    return null;
  end if;
  -- Offre verrouillée en exclusif après les missions et journées (même
  -- ordre que l'annulation par l'entreprise) : sélections, confirmations et
  -- annulations concurrentes de cette offre attendent la fin du désistement.
  select j.* into v_job from public.jobs j where j.id = v_app.job_id for update;
  if v_job.schedule_format is distinct from 'full_period'
     or v_job.status is distinct from 'active' or v_job.closed_at is not null then
    return null;
  end if;
  -- Période commencée : complément exact du refus de 17d-4a. Une période
  -- non commencée dont le candidat garde des journées reste hors d'ANN-19.
  -- Remplaçant sortant (arbitrage 2) : la période de l'offre a déjà commencé
  -- (cycle « remaining_days » parent) ; son propre début n'est pas exigé.
  if not v_successor and not exists (select 1 from public.mission_days d
                 where d.mission_id = v_mission.id
                   and (d.actual_start_time is not null
                        or public.completion_counts(d.completion_source)
                        or d.starts_at <= now())) then
    return null;
  end if;

  -- Contrat source : montant et horaires figés (jamais l'offre).
  select c.* into v_contract from public.contracts c where c.application_id = v_app.id;
  if not found then
    return null;
  end if;
  v_pay := case when jsonb_typeof(v_contract.contract_data -> 'mission_pay_per_candidate') = 'number'
                then (v_contract.contract_data ->> 'mission_pay_per_candidate')::numeric::integer end;
  if v_pay is null or v_pay <= 0
     or jsonb_typeof(v_contract.contract_data -> 'days') is distinct from 'array' then
    return null;
  end if;
  select sum(public.contract_day_minutes((e ->> 'start_time')::time, (e ->> 'end_time')::time))::integer
  into v_total
  from jsonb_array_elements(v_contract.contract_data -> 'days') e;
  if coalesce(v_total, 0) <= 0 then
    return null;
  end if;

  -- Journées de CE désistement, classées une fois, à l'instant du
  -- désistement : motif d'exclusion, ou null si la journée est retenue.
  select coalesce(jsonb_agg(jsonb_build_object(
           'mission_day_id', s.id, 'job_day_id', s.job_day_id, 'day_date', s.day_date,
           'start_time', s.st, 'end_time', s.et, 'starts_at', s.starts_at, 'ends_at', s.ends_at,
           'planned_minutes', public.contract_day_minutes(s.st, s.et),
           'reason', s.reason) order by s.starts_at), '[]'::jsonb)
  into v_days
  from (
    select d.id, d.job_day_id, d.scheduled_date as day_date, d.starts_at, d.ends_at,
           (c.e ->> 'start_time')::time as st, (c.e ->> 'end_time')::time as et,
           case
             when c.e is null then 'not_in_contract'
             when public.mission_day_cancelled_by(d.id) is distinct from 'candidate'
                  or public.company_date_cancelled(v_job.id, d.scheduled_date) then 'company_cancelled'
             when d.actual_start_time is not null or d.completion_source is not null
                  or d.starts_at <= now() then 'started'
             when d.starts_at - now() < interval '4 hours' then 'too_close'
           end as reason
    from public.candidate_cancellation_days cd
    join public.mission_days d on d.id = cd.mission_day_id
    left join lateral (
      select x as e from jsonb_array_elements(v_contract.contract_data -> 'days') x
      where (x ->> 'date')::date = d.scheduled_date
      limit 1) c on true
    where cd.cancellation_id = p_cancellation_id and cd.mission_id = v_mission.id) s;

  select count(*) filter (where s.reason is null),
         (sum(s.planned_minutes) filter (where s.reason is null))::integer,
         min(s.starts_at) filter (where s.reason is null),
         jsonb_agg(jsonb_build_object('date', s.day_date, 'reason', s.reason) order by s.starts_at)
           filter (where s.reason is not null)
  into v_count, v_replaced, v_first, v_excluded
  from jsonb_to_recordset(v_days) as s(mission_day_id uuid, job_day_id uuid, day_date date,
       start_time time, end_time time, starts_at timestamptz, ends_at timestamptz,
       planned_minutes integer, reason text);
  -- Aucune journée admissible : aucun cycle.
  if coalesce(v_count, 0) = 0 then
    return null;
  end if;

  -- ANN-19 (`[UV]` 2026-11-27) : un seul arrondi, sur le total, au franc
  -- inférieur. Toutes les journées du contrat source reprises : montant
  -- conservé (minutes_replaced = minutes_total, arbitrage 2).
  v_exact := v_pay::numeric * v_replaced / v_total;
  v_amount := floor(v_exact);
  -- Arbitrage 1 (`[UV]` 2026-11-27) : montant nul après arrondi → aucun
  -- cycle ni contrat à 0, raison et calcul tracés, entreprise informée une
  -- fois ; le désistement reste enregistré. Aucun montant minimum.
  if v_amount < 1 then
    insert into public.replacement_open_refusals (
      cancellation_id, mission_id, job_id, company_id, source_contract_id, parent_cycle_id, reason, detail)
    values (p_cancellation_id, v_mission.id, v_job.id, v_job.company_id, v_contract.id,
            v_app.replacement_cycle_id, 'zero_amount', jsonb_build_object(
              'days', v_count, 'excluded', coalesce(v_excluded, '[]'::jsonb),
              'source_pay', v_pay, 'minutes_replaced', v_replaced, 'minutes_total', v_total,
              'pay_exact', round(v_exact, 6), 'contract_pay', v_amount::integer,
              'rounding', 'floor_total_once'))
    on conflict do nothing;
    get diagnostics v_rows = row_count;
    if v_rows > 0 then
      select cp.user_id into v_company_user
      from public.company_profiles cp where cp.id = v_job.company_id;
      select string_agg(to_char(s.starts_at at time zone 'Africa/Douala', 'DD/MM/YYYY HH24:MI'), ', ' order by s.starts_at),
             string_agg(to_char(s.starts_at at time zone 'Africa/Douala', 'YYYY-MM-DD HH24:MI'), ', ' order by s.starts_at)
      into v_dates_fr, v_dates_en
      from jsonb_to_recordset(v_days) as s(starts_at timestamptz, reason text)
      where s.reason is null;
      -- Avis d'information (arbitrage 1), envoyé immédiatement, y compris
      -- si le dossier de l'entreprise est invalide ou son compte suspendu
      -- (ANN-22, option A, validée par l'utilisateur le 2026-11-29) :
      -- la suspension des alertes de
      -- recrutement ne le bloque pas ; il n'ouvre aucun cycle ni aucun droit
      -- de recrutement ; une seule fois par événement (clé de
      -- replacement_open_refusals, relance comprise) ; aucun nouvel envoi
      -- au rétablissement (replacement_alerts_resume ne lit que des cycles).
      perform public.incident_notify(v_company_user,
        'Remplacement non ouvert', 'Replacement not opened',
        '« ' || v_job.title || ' » : aucun recrutement de remplacement n''a été ouvert pour les journées abandonnées ('
          || v_dates_fr || ', heure de Douala). Le montant calculé pour ces journées est nul après arrondi au franc inférieur. Le désistement reste enregistré.',
        '"' || v_job.title || '": no replacement recruitment was opened for the abandoned days ('
          || v_dates_en || ', Douala time). The amount calculated for these days is zero after rounding down to the franc. The withdrawal remains recorded.',
        jsonb_build_object('kind', 'replacement_not_opened', 'reason', 'zero_amount',
                           'job_id', v_job.id, 'cancellation_id', p_cancellation_id,
                           'href', '/company/jobs/' || v_job.id));
    end if;
    return null;
  end if;

  insert into public.replacement_cycles (
    job_id, job_day_id, company_id, starts_at, closes_at, places_released, kind,
    source_mission_id, source_cancellation_id, source_application_id, source_contract_id,
    source_pay, minutes_replaced, minutes_total, pay_exact, contract_pay, pay_rounding,
    parent_cycle_id)
  values (
    v_job.id, null, v_job.company_id, v_first, v_first - interval '2 hours', 1, 'remaining_days',
    v_mission.id, p_cancellation_id, v_app.id, v_contract.id,
    v_pay, v_replaced, v_total, round(v_exact, 6), v_amount::integer, 'floor_total_once',
    v_app.replacement_cycle_id)
  on conflict (source_cancellation_id, source_mission_id) where kind = 'remaining_days' do nothing
  returning * into v_cycle;
  if v_cycle.id is null then
    -- Relance de la même demande : le cycle d'origine.
    select c.* into v_cycle from public.replacement_cycles c
    where c.kind = 'remaining_days' and c.source_cancellation_id = p_cancellation_id
      and c.source_mission_id = v_mission.id;
    return v_cycle.id;
  end if;

  insert into public.replacement_cycle_days (
    cycle_id, source_mission_day_id, job_day_id, day_date, start_time, end_time,
    starts_at, ends_at, planned_minutes)
  select v_cycle.id, s.mission_day_id, s.job_day_id, s.day_date, s.start_time, s.end_time,
         s.starts_at, s.ends_at, s.planned_minutes
  from jsonb_to_recordset(v_days) as s(mission_day_id uuid, job_day_id uuid, day_date date,
       start_time time, end_time time, starts_at timestamptz, ends_at timestamptz,
       planned_minutes integer, reason text)
  where s.reason is null;

  insert into public.replacement_cycle_events (cycle_id, kind, detail)
  values (v_cycle.id, 'opened', jsonb_build_object(
    'mission_id', v_mission.id, 'cancellation_id', p_cancellation_id,
    'kind', 'remaining_days', 'days', v_count,
    'excluded', coalesce(v_excluded, '[]'::jsonb),
    'source_contract_id', v_contract.id,
    'source_pay', v_pay, 'minutes_replaced', v_replaced, 'minutes_total', v_total,
    'pay_exact', round(v_exact, 6), 'contract_pay', v_amount::integer,
    'rounding', 'floor_total_once', 'parent_cycle_id', v_app.replacement_cycle_id,
    'successor_before_start', v_successor and not exists (
      select 1 from public.mission_days d where d.mission_id = v_mission.id
        and (d.actual_start_time is not null or public.completion_counts(d.completion_source)
             or d.starts_at <= now()))));

  insert into public.replacement_cycle_sources (mission_id, cycle_id, cancellation_id, application_id, candidate_id)
  values (v_mission.id, v_cycle.id, p_cancellation_id, v_app.id, v_app.candidate_id);

  perform public.replacement_cycle_alert(v_cycle.id);
  -- REP-04 : un recrutement encore possible tient l'unité « offre » fermée.
  perform public.refresh_reputation('company', v_job.company_id, 'job');
  return v_cycle.id;
end;
$$;
revoke all on function public.replacement_cycle_on_started_withdrawal(uuid, uuid) from public, anon, authenticated, service_role;

-- Reprise de 20261128120000 : seul un cycle « scope » reçoit une place
-- supplémentaire (un cycle « remaining_days » n'a qu'une source).
create or replace function public.replacement_cycle_on_withdrawal(
  p_cancellation_id uuid, p_mission_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_mission public.missions;
  v_app public.job_applications;
  v_job public.jobs;
  v_start timestamptz;
  v_cycle public.replacement_cycles;
begin
  select m.* into v_mission from public.missions m where m.id = p_mission_id;
  if not found or v_mission.cancelled_by is distinct from 'candidate' then
    return null;
  end if;
  select a.* into v_app from public.job_applications a where a.id = v_mission.application_id;
  if not found or v_app.status is distinct from 'withdrawn' then
    return null;
  end if;
  -- Remplaçant d'un cycle « remaining_days » : voie 17d-4c seulement
  -- (replacement_cycle_on_started_withdrawal, arbitrage 2).
  if exists (select 1 from public.replacement_cycles c
             where c.id = v_app.replacement_cycle_id and c.kind = 'remaining_days') then
    return null;
  end if;
  -- Offre déjà verrouillée par le compteur des places (même transaction).
  select j.* into v_job from public.jobs j where j.id = v_app.job_id for update;
  if v_job.status is distinct from 'active' or v_job.closed_at is not null then
    return null;
  end if;
  -- Période déjà commencée ou travail confirmé : hors 17d-4a (ANN-19).
  if exists (select 1 from public.mission_days d
             where d.mission_id = v_mission.id
               and (d.actual_start_time is not null
                    or public.completion_counts(d.completion_source)
                    or d.starts_at <= now())) then
    return null;
  end if;

  if v_app.job_day_id is not null then
    select d.starts_at into v_start from public.job_days d where d.id = v_app.job_day_id for update;
  else
    select min(e.starts_at) into v_start from public.job_effective_days(v_job.id) e;
  end if;
  -- Au moins 4 h avant le début concerné (limite incluse).
  if v_start is null or v_start - now() < interval '4 hours' then
    return null;
  end if;
  -- Date de la portée déjà annulée par l'entreprise (ANN-08, dates
  -- entières) : aucune place n'est rouverte sur une date annulée.
  if (v_app.job_day_id is not null
      and exists (select 1 from public.job_days d
                  where d.id = v_app.job_day_id
                    and public.company_date_cancelled(v_job.id, d.day_date)))
     or (v_app.job_day_id is null and public.job_has_cancelled_date(v_job.id)) then
    return null;
  end if;

  select c.* into v_cycle from public.replacement_cycles c
  where c.job_id = v_job.id and c.job_day_id is not distinct from v_app.job_day_id
    and c.kind = 'scope'
  for update;
  if not found then
    insert into public.replacement_cycles (job_id, job_day_id, company_id, starts_at, closes_at, places_released)
    values (v_job.id, v_app.job_day_id, v_job.company_id, v_start, v_start - interval '2 hours', 1)
    returning * into v_cycle;
    insert into public.replacement_cycle_events (cycle_id, kind, detail)
    values (v_cycle.id, 'opened', jsonb_build_object('mission_id', v_mission.id,
                                                     'cancellation_id', p_cancellation_id));
  else
    if exists (select 1 from public.replacement_cycle_sources s
               where s.mission_id = v_mission.id and s.cycle_id = v_cycle.id) then
      return v_cycle.id;
    end if;
    -- Même portée, même début : la fermeture ne bouge pas.
    update public.replacement_cycles c set places_released = c.places_released + 1
    where c.id = v_cycle.id
    returning * into v_cycle;
    insert into public.replacement_cycle_events (cycle_id, kind, detail)
    values (v_cycle.id, 'place_added', jsonb_build_object('mission_id', v_mission.id,
                                                          'cancellation_id', p_cancellation_id));
  end if;

  insert into public.replacement_cycle_sources (mission_id, cycle_id, cancellation_id, application_id, candidate_id)
  values (v_mission.id, v_cycle.id, p_cancellation_id, v_app.id, v_app.candidate_id);

  perform public.replacement_cycle_alert(v_cycle.id);
  -- REP-04 : un recrutement encore possible tient l'unité « offre » fermée.
  perform public.refresh_reputation('company', v_job.company_id, 'job');
  return v_cycle.id;
end;
$$;
revoke all on function public.replacement_cycle_on_withdrawal(uuid, uuid) from public, anon, authenticated, service_role;

-- ════════════════════════════════════════════════════════════════════
-- 4. Annulation par l'entreprise d'une date figée
-- ════════════════════════════════════════════════════════════════════
-- Reprise de 20261128120000. Cycle « remaining_days » : fermé seulement si
-- la date annulée appartient à ses journées figées (règle de 17d-4a, sans
-- réécrire l'ensemble).
create or replace function public.replacement_cycles_on_company_cancellation(p_cancellation_id uuid)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_cycle public.replacement_cycles;
  v_places integer;
  v_count integer := 0;
begin
  for v_cycle in
    select c.* from public.replacement_cycles c
    where c.cancelled_at is null
      and exists (
        select 1 from public.company_cancellation_days cd
        where cd.cancellation_id = p_cancellation_id
          and cd.job_id = c.job_id
          and case
                when c.kind = 'remaining_days' then
                  exists (select 1 from public.replacement_cycle_days x
                          where x.cycle_id = c.id and x.day_date = cd.scheduled_date)
                else
                  c.job_day_id is null
                  or cd.scheduled_date = (select d.day_date from public.job_days d
                                          where d.id = c.job_day_id)
              end)
    order by c.id
    for update
  loop
    v_places := greatest(0, v_cycle.places_released - v_cycle.places_filled - v_cycle.places_cancelled);
    update public.replacement_cycles c
    set places_cancelled = c.places_cancelled + v_places,
        cancelled_at = now(),
        company_cancellation_id = p_cancellation_id
    where c.id = v_cycle.id;
    insert into public.replacement_cycle_events (cycle_id, kind, detail)
    values (v_cycle.id, 'company_cancelled',
            jsonb_build_object('cancellation_id', p_cancellation_id,
                               'places_cancelled', v_places,
                               'places_filled', v_cycle.places_filled));
    v_count := v_count + 1;
  end loop;
  if v_count > 0 then
    perform public.refresh_reputation('company',
      (select c.company_id from public.company_cancellations c where c.id = p_cancellation_id), 'job');
  end if;
  return v_count;
end;
$$;
revoke all on function public.replacement_cycles_on_company_cancellation(uuid) from public, anon, authenticated, service_role;

-- ════════════════════════════════════════════════════════════════════
-- 5. Désistement : ouverture du cycle sur une période commencée
-- ════════════════════════════════════════════════════════════════════
-- Reprise de 20261128120000 (corps inchangé, lignes « Lot 17d-4c »).
create or replace function public.request_candidate_cancellation(p_request_id uuid, p_day_ids uuid[], p_reason_code text, p_reason_text text, p_evidence_choice text)
 RETURNS TABLE(cancellation_id uuid, status text, late_day_count integer, day_count integer, already_recorded boolean)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $$
declare
  v_uid uuid := auth.uid();
  v_profile uuid;
  v_existing public.candidate_cancellations;
  v_ids uuid[];
  v_job uuid;
  v_mission record;
  v_day record;
  v_class record;
  v_late integer := 0;
  v_status text;
  v_id uuid;
  v_reason_text text := nullif(btrim(coalesce(p_reason_text, '')), '');
  v_company_user uuid;
  v_title text;
  v_dates_fr text;
  v_dates_en text;
  v_first_name text;
  v_withdrawn uuid[] := '{}';
  v_mid uuid;
begin
  if v_uid is null then
    raise exception 'not_authenticated' using errcode = '42501';
  end if;
  if p_request_id is null then
    raise exception 'request_invalid';
  end if;
  select cp.id, cp.first_name into v_profile, v_first_name
  from public.candidate_profiles cp where cp.user_id = v_uid;
  if v_profile is null then
    raise exception 'mission_not_found';
  end if;

  select array_agg(distinct x) into v_ids from unnest(coalesce(p_day_ids, '{}'::uuid[])) x where x is not null;
  if coalesce(cardinality(v_ids), 0) = 0 or cardinality(v_ids) > 31 then
    raise exception 'days_invalid';
  end if;

  -- Relance : résultat d'origine.
  select c.* into v_existing from public.candidate_cancellations c where c.request_id = p_request_id;
  if found then
    if v_existing.candidate_user_id <> v_uid
       or (select array_agg(cd.mission_day_id order by cd.mission_day_id)
           from public.candidate_cancellation_days cd where cd.cancellation_id = v_existing.id)
          is distinct from (select array_agg(x order by x) from unnest(v_ids) x) then
      raise exception 'request_conflict';
    end if;
    return query select v_existing.id, v_existing.status, v_existing.late_day_count,
      v_existing.day_count, true;
    return;
  end if;

  -- Lot 17d-3 : compte suspendu → demande au support (request_support_cancellation),
  -- jamais un désistement qualifié ni sanctionné.
  if (select u.is_active from public.users u where u.id = v_uid) is false then
    raise exception 'account_suspended' using errcode = '42501';
  end if;

  -- Verrous : missions (ordre des identifiants), puis journées — même
  -- ordre que le début, le code et la confirmation par le support.
  for v_mission in
    select m.id, m.job_id, m.candidate_id, m.status, m.application_id
    from public.missions m
    where m.id in (select d.mission_id from public.mission_days d where d.id = any (v_ids))
    order by m.id
    for update
  loop
    if v_mission.candidate_id <> v_profile then
      raise exception 'mission_not_found';
    end if;
    if v_job is null then
      v_job := v_mission.job_id;
    elsif v_job <> v_mission.job_id then
      raise exception 'days_invalid';
    end if;
  end loop;
  if v_job is null then
    raise exception 'days_invalid';
  end if;

  -- Lot 17d-4a : concurrence sur la même demande (même identifiant) → le
  -- résultat d'origine, relu avant l'état des missions que cette demande
  -- vient de modifier (auparavant : refus mission_not_active). Aucune
  -- nouvelle écriture : ni place, ni cycle, ni avis supplémentaire.
  select c.* into v_existing from public.candidate_cancellations c where c.request_id = p_request_id;
  if found then
    if v_existing.candidate_user_id <> v_uid
       or (select array_agg(cd.mission_day_id order by cd.mission_day_id)
           from public.candidate_cancellation_days cd where cd.cancellation_id = v_existing.id)
          is distinct from (select array_agg(x order by x) from unnest(v_ids) x) then
      raise exception 'request_conflict';
    end if;
    return query select v_existing.id, v_existing.status, v_existing.late_day_count,
      v_existing.day_count, true;
    return;
  end if;

  -- Demande différente : mission déjà libérée ou interrompue → refus.
  for v_mission in
    select m.id, m.status, m.application_id
    from public.missions m
    where m.id in (select d.mission_id from public.mission_days d where d.id = any (v_ids))
  loop
    if v_mission.status not in ('pending', 'confirmed', 'in_progress')
       or (select a.status from public.job_applications a where a.id = v_mission.application_id)
          is distinct from 'selected' then
      raise exception 'mission_not_active';
    end if;
  end loop;

  for v_day in
    select d.* from public.mission_days d where d.id = any (v_ids) order by d.id for update
  loop
    if exists (select 1 from public.candidate_cancellation_days cd where cd.mission_day_id = v_day.id) then
      raise exception 'day_already_cancelled';
    end if;
    if v_day.actual_start_time is not null or public.completion_counts(v_day.completion_source) then
      raise exception 'day_started';
    end if;
    if now() >= v_day.starts_at then
      raise exception 'day_already_begun';
    end if;
  end loop;
  if (select count(*) from public.mission_days d where d.id = any (v_ids)) <> cardinality(v_ids) then
    raise exception 'days_invalid';
  end if;

  select count(*) into v_late
  from unnest(v_ids) x cross join lateral public.classify_cancellation_day(x, now()) k
  where k.classification = 'late';

  if v_late > 0 then
    if p_reason_code is null or p_reason_code not in ('illness', 'family_emergency', 'transport',
                                                      'late_notification', 'other') then
      raise exception 'reason_required';
    end if;
    if p_evidence_choice is null or p_evidence_choice not in ('provided', 'none') then
      raise exception 'evidence_choice_required';
    end if;
    v_status := case p_evidence_choice when 'none' then 'sanctioned_no_evidence' else 'awaiting_evidence' end;
  else
    if p_reason_code is not null and p_reason_code not in ('illness', 'family_emergency', 'transport',
                                                           'late_notification', 'other') then
      raise exception 'reason_required';
    end if;
    v_status := 'closed_no_sanction';
  end if;
  if char_length(v_reason_text) > 1000 then
    raise exception 'reason_too_long';
  end if;

  insert into public.candidate_cancellations (
    request_id, candidate_id, candidate_user_id, job_id, day_count, late_day_count,
    reason_code, reason_text, evidence_choice, status)
  values (p_request_id, v_profile, v_uid, v_job, cardinality(v_ids), v_late,
          p_reason_code, v_reason_text,
          case when v_late > 0 then p_evidence_choice end, v_status)
  returning id into v_id;

  insert into public.candidate_cancellation_days (
    mission_day_id, cancellation_id, mission_id, starts_at, classification, terms_source,
    candidate_plan, cancellation_notice_hours, deadline_at, reaction_until)
  select d.id, v_id, d.mission_id, d.starts_at, k.classification, k.terms_source,
         k.candidate_plan, k.cancellation_notice_hours, k.deadline_at, k.reaction_until
  from public.mission_days d cross join lateral public.classify_cancellation_day(d.id, now()) k
  where d.id = any (v_ids);

  -- Effets sur les engagements : mission entièrement annulée → annulée et
  -- place libérée (candidature « withdrawn ») ; mission interrompue
  -- (journées restantes toutes annulées ou confirmées) → annulée, place
  -- conservée (17d-4c : remplacement des journées abandonnées ci-dessous).
  for v_mission in
    select distinct d.mission_id as id from public.mission_days d where d.id = any (v_ids)
  loop
    if not exists (select 1 from public.mission_days d
                   where d.mission_id = v_mission.id
                     and not exists (select 1 from public.candidate_cancellation_days cd
                                     where cd.mission_day_id = d.id)) then
      update public.missions m
      set status = 'cancelled', cancelled_by = 'candidate', cancellation_reason = 'candidate_cancellation'
      where m.id = v_mission.id;
      update public.job_applications a set status = 'withdrawn'
      where a.id = (select m.application_id from public.missions m where m.id = v_mission.id)
        and a.status = 'selected';
      v_withdrawn := v_withdrawn || v_mission.id;
    else
      perform public.mission_close_if_interrupted(v_mission.id);
    end if;
  end loop;

  -- Entreprise prévenue, sans classement ni plan.
  select cp.user_id, j.title into v_company_user, v_title
  from public.jobs j join public.company_profiles cp on cp.id = j.company_id where j.id = v_job;
  select string_agg(to_char(d.starts_at at time zone 'Africa/Douala', 'DD/MM/YYYY HH24:MI'), ', ' order by d.starts_at),
         string_agg(to_char(d.starts_at at time zone 'Africa/Douala', 'YYYY-MM-DD HH24:MI'), ', ' order by d.starts_at)
  into v_dates_fr, v_dates_en
  from public.mission_days d where d.id = any (v_ids);
  perform public.incident_notify(v_company_user, 'Désistement d''un candidat', 'Candidate withdrawal',
    coalesce(v_first_name, 'Le candidat') || ' s''est désisté(e) de « ' || v_title || ' » : ' || v_dates_fr || ' (heure de Douala).',
    coalesce(v_first_name, 'The candidate') || ' withdrew from "' || v_title || '": ' || v_dates_en || ' (Douala time).',
    jsonb_build_object('kind', 'candidate_cancellation', 'job_id', v_job, 'cancellation_id', v_id));
  perform public.incident_notify(v_uid, 'Annulation enregistrée', 'Cancellation recorded',
    case v_status
      when 'closed_no_sanction' then 'Votre désistement est enregistré, sans sanction.'
      when 'sanctioned_no_evidence' then 'Votre désistement est enregistré. Hors délai et sans justificatif : un manquement est retenu (−5 unités d''expérience). Recours possible pendant 7 jours.'
      else 'Votre désistement est enregistré. Déposez votre justificatif : le support l''examinera avant toute sanction.' end,
    case v_status
      when 'closed_no_sanction' then 'Your withdrawal is recorded, with no sanction.'
      when 'sanctioned_no_evidence' then 'Your withdrawal is recorded. Late and without proof: a breach is recorded (−5 experience units). You may appeal within 7 days.'
      else 'Your withdrawal is recorded. Upload your proof: support will review it before any sanction.' end,
    jsonb_build_object('kind', 'candidate_cancellation', 'cancellation_id', v_id));

  -- Lot 17d-4a (ANN-14) : place réellement libérée → cycle de remplacement
  -- et avis, dans cette transaction. Seul déclencheur.
  foreach v_mid in array v_withdrawn loop
    perform public.replacement_cycle_on_withdrawal(v_id, v_mid);
  end loop;
  -- Lot 17d-4c (ANN-19) : période complète déjà commencée → cycle limité
  -- aux journées abandonnées admissibles, dans cette transaction. Toutes
  -- les missions du désistement : une mission entièrement libérée n'y est
  -- retenue que pour un remplaçant d'un cycle « remaining_days »
  -- (arbitrage 2), que la voie 17d-4a écarte ; les deux voies s'excluent.
  for v_mission in
    select distinct d.mission_id as id from public.mission_days d where d.id = any (v_ids)
    order by 1
  loop
    perform public.replacement_cycle_on_started_withdrawal(v_id, v_mission.id);
  end loop;

  if v_status = 'sanctioned_no_evidence' then
    perform public.cancellation_apply_sanction(v_id, 'cancellation_flow', null);
  end if;

  return query select v_id, v_status, v_late, cardinality(v_ids), false;
end;
$$;
revoke all on function public.request_candidate_cancellation(uuid, uuid[], text, text, text) from public, anon;
grant execute on function public.request_candidate_cancellation(uuid, uuid[], text, text, text) to authenticated;

-- ════════════════════════════════════════════════════════════════════
-- 6. Sélection : contrat limité aux journées figées
-- ════════════════════════════════════════════════════════════════════
-- Reprise de 20261128120000 (lignes « Lot 17d-4c »).
create or replace function public.selection_prepare(p_uid uuid, p_application_id uuid)
returns jsonb
language plpgsql
stable
set search_path = ''
as $$
declare
  v_company record;
  v_application public.job_applications;
  v_job public.jobs;
  v_day public.job_days;
  v_candidate record;
  v_days jsonb;
  v_ranges tstzrange[];
  v_count integer;
  v_pay integer;
  v_first record;
  v_last_date date;
  v_template text;
  v_terms jsonb;
  v_clauses jsonb;
  v_cycle public.replacement_cycles;
  v_block text;
begin
  select * into v_company from public.selection_company_of(p_uid);

  select a.* into v_application
  from public.job_applications a where a.id = p_application_id;
  if not found then
    raise exception 'application_not_found';
  end if;
  select j.* into v_job from public.jobs j where j.id = v_application.job_id;
  if not found or v_job.company_id is distinct from v_company.id then
    raise exception 'application_not_found';
  end if;

  -- Présélection (retirée au lot 13) : une candidature encore
  -- présélectionnée se traite comme une candidature en attente.
  if v_application.status not in ('pending', 'shortlisted') then
    raise exception 'application_not_selectable';
  end if;
  if v_job.status is distinct from 'active' then
    raise exception 'job_not_available';
  end if;
  if not public.company_dossier_valid(v_company.id) then
    raise exception 'company_not_verified' using errcode = '42501';
  end if;

  if v_application.job_day_id is not null then
    select d.* into v_day from public.job_days d
    where d.id = v_application.job_day_id and d.job_id = v_job.id;
    if not found then
      raise exception 'application_not_found';
    end if;
  end if;

  -- Lot 17d-4a : confirmation liée à un cycle de remplacement → fenêtre et
  -- places du cycle (jamais l'échéance initiale, inchangée).
  if v_application.replacement_cycle_id is not null then
    select c.* into v_cycle from public.replacement_cycles c
    where c.id = v_application.replacement_cycle_id and c.job_id = v_job.id;
    if not found then
      raise exception 'application_not_found';
    end if;
    -- Date de la portée annulée par l'entreprise : places neutralisées.
    if v_cycle.cancelled_at is not null then
      raise exception 'replacement_cancelled';
    end if;
    if now() >= v_cycle.closes_at then
      raise exception 'replacement_closed';
    end if;
    -- Lot 17d-4c : places du cycle et capacité de chaque journée figée.
    if public.replacement_cycle_remaining(v_cycle) <= 0 then
      raise exception 'no_positions';
    end if;
  elsif v_application.job_day_id is not null then
    if v_day.applications_close_at is null or now() >= v_day.applications_close_at then
      raise exception 'recruitment_closed';
    end if;
    if v_day.positions_filled >= coalesce(v_day.positions_available, 1) then
      raise exception 'no_positions';
    end if;
  else
    if v_job.applications_close_at is null or now() >= v_job.applications_close_at then
      raise exception 'recruitment_closed';
    end if;
    if coalesce(v_job.positions_filled, 0) >= coalesce(v_job.positions_available, 1) then
      raise exception 'no_positions';
    end if;
  end if;

  select cp.id, cp.user_id, cp.first_name, cp.last_name, u.is_active,
         u.locale::text as locale
  into v_candidate
  from public.candidate_profiles cp
  join public.users u on u.id = cp.user_id
  where cp.id = v_application.candidate_id;
  if not found or v_candidate.is_active is false then
    raise exception 'candidate_unavailable';
  end if;
  -- Lot 17d-4a : profil, CNI, documents et désistement revérifiés pour un
  -- remplacement ; refus générique côté entreprise (DON-04). Les conflits
  -- d'horaires gardent leur code ci-dessous.
  if v_cycle.id is not null then
    v_block := public.replacement_candidate_blocker(v_candidate.id, v_cycle);
    if v_block is not null and v_block <> 'schedule_conflict' then
      raise exception 'candidate_unavailable';
    end if;
  end if;

  if v_cycle.kind = 'remaining_days' then
    -- Lot 17d-4c (ANN-19) : journées figées à l'ouverture, horaires du
    -- contrat source ; montant du cycle (arrondi une fois, au franc
    -- inférieur), jamais celui de l'offre.
    select jsonb_agg(jsonb_build_object(
             'job_day_id', d.job_day_id, 'date', d.day_date,
             'start_time', d.start_time, 'end_time', d.end_time,
             'starts_at', d.starts_at, 'ends_at', d.ends_at) order by d.starts_at),
           array_agg(tstzrange(d.starts_at, d.ends_at) order by d.starts_at)
    into v_days, v_ranges
    from public.replacement_cycle_days d where d.cycle_id = v_cycle.id;
    if v_days is null then
      raise exception 'job_days_missing';
    end if;
    v_pay := v_cycle.contract_pay;
  elsif v_application.job_day_id is not null then
    v_days := jsonb_build_array(jsonb_build_object(
      'job_day_id', v_day.id, 'date', v_day.day_date,
      'start_time', v_day.start_time, 'end_time', v_day.end_time,
      'starts_at', v_day.starts_at, 'ends_at', v_day.ends_at));
    v_ranges := array[tstzrange(v_day.starts_at, v_day.ends_at)];
    v_pay := v_day.mission_pay_per_candidate;
  else
    select jsonb_agg(jsonb_build_object(
             'job_day_id', e.day_id, 'date', e.day_date,
             'start_time', e.start_time, 'end_time', e.end_time,
             'starts_at', e.starts_at, 'ends_at', e.ends_at) order by e.starts_at),
           array_agg(tstzrange(e.starts_at, e.ends_at) order by e.starts_at)
    into v_days, v_ranges
    from public.job_effective_days(v_job.id) e;
    if v_days is null then
      raise exception 'job_days_missing';
    end if;
    v_pay := v_job.mission_pay_per_candidate;
  end if;

  -- Lot 17d-4a : aucune nouvelle sélection n'inclut une date annulée par
  -- l'entreprise (ANN-08), même si l'échéance initiale reste ouverte.
  if exists (select 1 from jsonb_array_elements(v_days) x
             where public.company_date_cancelled(v_job.id, (x ->> 'date')::date)) then
    raise exception 'date_cancelled';
  end if;

  -- Aucun détail des autres engagements n'est renvoyé à l'entreprise.
  if cardinality(public.candidate_schedule_conflicts(v_candidate.id, v_ranges)) > 0 then
    raise exception 'candidate_schedule_conflict';
  end if;

  v_count := jsonb_array_length(v_days);
  -- SRS §6.7 : 3 journées travaillées ou plus → formalisé.
  v_template := case when v_count >= 3 then 'formal' else 'simple' end;

  select (x ->> 'date')::date as d, (x ->> 'start_time')::time as st,
         (x ->> 'end_time')::time as et
  into v_first
  from jsonb_array_elements(v_days) with ordinality t(x, ord) where t.ord = 1;
  v_last_date := (v_days -> (v_count - 1) ->> 'date')::date;

  v_clauses := public.current_contract_clauses(v_template);
  if v_clauses is null then
    raise exception 'contracts: no clause version for template %', v_template
      using errcode = '23514';
  end if;

  v_terms := jsonb_build_object(
    'job_title', v_job.title,
    'company_name', v_company.company_name,
    'schedule_format', v_job.schedule_format,
    'start_date', v_first.d,
    'end_date', v_last_date,
    'start_time', v_first.st,
    'end_time', v_first.et,
    'day_count', v_count,
    'days', (select jsonb_agg(t.x - 'job_day_id' order by t.ord)
             from jsonb_array_elements(v_days) with ordinality t(x, ord)),
    'break_minutes', v_job.break_duration_minutes,
    'address', v_job.address,
    'city', v_job.city,
    'mission_pay_per_candidate', v_pay,
    'currency', 'XAF',
    'pay_basis', 'per_mission',
    'clauses', v_clauses
  );
  -- Lot 17d-4c : contrat de remplacement des journées restantes (marque
  -- lue par l'écran du contrat ; aucune donnée du premier candidat).
  if v_cycle.kind = 'remaining_days' then
    v_terms := v_terms || jsonb_build_object('replacement', jsonb_build_object(
      'kind', 'remaining_days', 'cycle_id', v_cycle.id, 'pay_rounding', v_cycle.pay_rounding));
  end if;

  return jsonb_build_object(
    'application_id', v_application.id,
    'job_id', v_job.id,
    'job_day_id', v_application.job_day_id,
    'job_title', v_job.title,
    'company_id', v_company.id,
    'company_name', v_company.company_name,
    'candidate_id', v_candidate.id,
    'candidate_user_id', v_candidate.user_id,
    'candidate_locale', v_candidate.locale,
    'candidate_name', nullif(btrim(concat_ws(' ', v_candidate.first_name,
        nullif(upper(left(btrim(coalesce(v_candidate.last_name, '')), 1)) || '.', '.'))), ''),
    'template', v_template,
    'days', v_days,
    'day_count', v_count,
    'first_date', v_first.d,
    'first_start', v_first.st,
    'first_end', v_first.et,
    'last_date', v_last_date,
    'break_minutes', v_job.break_duration_minutes,
    'terms', v_terms,
    'proposal_hash', public.contract_proposal_hash(
      v_application.id, v_job.id, v_candidate.id, v_company.id, v_template, v_terms)
  );
end;
$$;
revoke all on function public.selection_prepare(uuid, uuid) from public, anon, authenticated;

-- Reprise de 20261113120000 : le remplaçant d'une période commencée ne
-- s'ajoute pas aux places pourvues de l'offre (la place reste celle du
-- premier candidat, toujours « selected ») — aucun double comptage.
create or replace function public.sync_job_positions_filled()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_delta integer := case when new.status = 'selected' then 1 else -1 end;
begin
  if new.replacement_cycle_id is not null
     and exists (select 1 from public.replacement_cycles c
                 where c.id = new.replacement_cycle_id and c.kind = 'remaining_days') then
    return null;
  end if;
  update public.jobs j
  set positions_filled = greatest(coalesce(j.positions_filled, 0) + v_delta, 0)
  where j.id = new.job_id;
  if new.job_day_id is not null then
    update public.job_days d
    set positions_filled = greatest(d.positions_filled + v_delta, 0)
    where d.id = new.job_day_id;
  end if;
  return null;
end;
$$;
revoke all on function public.sync_job_positions_filled() from public, anon, authenticated;

-- ════════════════════════════════════════════════════════════════════
-- 7. Lectures (candidat, visiteur, entreprise)
-- ════════════════════════════════════════════════════════════════════
-- Reprise de 20261128120000 : date annulée lue sur les journées figées.
create or replace function public.company_job_applicants(p_job_id uuid)
returns table (
  application_id uuid,
  status public.application_status,
  match_score numeric,
  distance_km numeric,
  rejection_reason text,
  created_at timestamptz,
  first_name text,
  last_initial text,
  has_photo boolean,
  reputation_stars numeric,
  skills text[],
  job_day_id uuid,
  day_date date,
  day_starts_at timestamptz,
  day_ends_at timestamptz,
  contract_id uuid,
  contract_to_sign boolean,
  replacement_cycle_id uuid,
  replacement_closes_at timestamptz,
  date_cancelled boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.jobs j
    join public.company_profiles cp on cp.id = j.company_id
    where j.id = p_job_id and cp.user_id = (select auth.uid())
  ) then
    raise exception 'job_not_found';
  end if;

  return query
  select a.id, a.status, a.match_score, a.distance_km, a.rejection_reason,
         a.created_at,
         c.first_name,
         nullif(upper(left(btrim(coalesce(c.last_name, '')), 1)), ''),
         c.profile_photo_url is not null,
         public.reputation_stars_for('candidate', c.id),
         coalesce((select array_agg(s.skill_name order by s.skill_name)
                   from public.candidate_skills s
                   where s.candidate_id = c.id), '{}'::text[]),
         d.id, d.day_date, d.starts_at, d.ends_at,
         k.id,
         k.id is not null and k.company_signed_at is null
           and coalesce(k.status, 'pending') not in ('rejected', 'expired'),
         a.replacement_cycle_id, rc.closes_at,
         case when a.job_day_id is not null then public.company_date_cancelled(a.job_id, d.day_date)
              -- Lot 17d-4c : journées figées du cycle seulement.
              when rc.kind = 'remaining_days' then
                exists (select 1 from public.replacement_cycle_days x
                        where x.cycle_id = rc.id and public.company_date_cancelled(a.job_id, x.day_date))
              else public.job_has_cancelled_date(a.job_id) end
  from public.job_applications a
  join public.candidate_profiles c on c.id = a.candidate_id
  left join public.job_days d on d.id = a.job_day_id
  left join public.contracts k on k.application_id = a.id
  left join public.replacement_cycles rc on rc.id = a.replacement_cycle_id
  where a.job_id = p_job_id
  order by d.starts_at nulls first, a.match_score desc nulls last, a.created_at;
end;
$$;
revoke all on function public.company_job_applicants(uuid) from public, anon;
grant execute on function public.company_job_applicants(uuid) to authenticated;

-- Reprise de 20261128120000 : nature, journées figées et montant fixe du
-- contrat proposé (présentés avant la confirmation d'intérêt).
drop function if exists public.job_replacement_cycles(uuid);
create function public.job_replacement_cycles(p_job_id uuid)
returns table (
  cycle_id uuid,
  job_day_id uuid,
  day_date date,
  starts_at timestamptz,
  ends_at timestamptz,
  closes_at timestamptz,
  places_open integer,
  state text,
  my_application_id uuid,
  my_status public.application_status,
  my_blocker text,
  server_now timestamptz,
  kind text,
  days jsonb,
  contract_pay integer
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_job public.jobs;
  v_candidate uuid;
begin
  select j.* into v_job from public.jobs j where j.id = p_job_id;
  if not found
     or not ((v_job.status = 'active'
              and (public.company_dossier_valid(v_job.company_id)
                   or public.candidate_applied_to_job(v_job.id)))
             or exists (select 1 from public.company_profiles cp
                        where cp.id = v_job.company_id and cp.user_id = v_uid)) then
    raise exception 'job_not_found';
  end if;
  select cp.id into v_candidate from public.candidate_profiles cp where cp.user_id = v_uid;

  return query
  select c.id, c.job_day_id, d.day_date,
         c.starts_at,
         coalesce(d.ends_at,
                  (select max(x.ends_at) from public.replacement_cycle_days x where x.cycle_id = c.id),
                  (select max(e.ends_at) from public.job_effective_days(c.job_id) e)),
         c.closes_at,
         public.replacement_cycle_remaining(c),
         public.replacement_cycle_state(c, now()),
         a.id, a.status,
         case when v_candidate is not null and a.id is null
              then public.replacement_candidate_blocker(v_candidate, c) end,
         now(),
         c.kind,
         case when c.kind = 'remaining_days' then public.replacement_cycle_days_json(c.id) end,
         c.contract_pay
  from public.replacement_cycles c
  left join public.job_days d on d.id = c.job_day_id
  left join public.job_applications a
    on v_candidate is not null and a.replacement_cycle_id = c.id and a.candidate_id = v_candidate
  where c.job_id = p_job_id
  order by c.starts_at;
end;
$$;
revoke all on function public.job_replacement_cycles(uuid) from public;
grant execute on function public.job_replacement_cycles(uuid) to anon, authenticated;

drop function if exists public.company_replacement_cycles(uuid);
create function public.company_replacement_cycles(p_job_id uuid)
returns table (
  cycle_id uuid,
  job_day_id uuid,
  day_date date,
  starts_at timestamptz,
  closes_at timestamptz,
  places_released integer,
  places_filled integer,
  places_open integer,
  state text,
  confirmations integer,
  alerts_withheld boolean,
  server_now timestamptz,
  kind text,
  days jsonb,
  contract_pay integer
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.jobs j
    join public.company_profiles cp on cp.id = j.company_id
    where j.id = p_job_id and cp.user_id = (select auth.uid())
  ) then
    raise exception 'job_not_found';
  end if;
  return query
  select c.id, c.job_day_id, d.day_date, c.starts_at, c.closes_at,
         c.places_released, c.places_filled,
         public.replacement_cycle_remaining(c),
         public.replacement_cycle_state(c, now()),
         (select count(*)::integer from public.job_applications a
          where a.replacement_cycle_id = c.id and a.status in ('pending', 'shortlisted')),
         exists (select 1 from public.replacement_cycle_events e
                 where e.cycle_id = c.id and e.kind = 'alerts_withheld'),
         now(),
         c.kind,
         case when c.kind = 'remaining_days' then public.replacement_cycle_days_json(c.id) end,
         c.contract_pay
  from public.replacement_cycles c
  left join public.job_days d on d.id = c.job_day_id
  where c.job_id = p_job_id
  order by c.starts_at;
end;
$$;
revoke all on function public.company_replacement_cycles(uuid) from public, anon;
grant execute on function public.company_replacement_cycles(uuid) to authenticated;

-- ════════════════════════════════════════════════════════════════════
-- 8. Avis (application) et paramètres de l'e-mail
-- ════════════════════════════════════════════════════════════════════
-- Reprise de 20261129120000 : pour un cycle « remaining_days », l'avis
-- nomme les journées retenues et le montant fixe du contrat proposé.
create or replace function public.replacement_cycle_alert(p_cycle_id uuid)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_cycle public.replacement_cycles;
  v_job public.jobs;
  v_company_user uuid;
  v_rows integer;
  v_count integer := 0;
  v_intent boolean;
  v_when_fr text;
  v_when_en text;
  v_close_fr text;
  v_close_en text;
  v_pay_fr text := '';
  v_pay_en text := '';
  v_n integer;
  v_last timestamptz;
  r record;
begin
  select c.* into v_cycle from public.replacement_cycles c where c.id = p_cycle_id;
  select j.* into v_job from public.jobs j where j.id = v_cycle.job_id;
  select cp.user_id into v_company_user
  from public.company_profiles cp where cp.id = v_job.company_id;

  -- ANN-22 (`[UV]` 2026-11-26) : dossier non valide ou compte suspendu →
  -- aucun avis, ni dans l'application ni par e-mail. Le cycle reste tracé et
  -- sa fenêtre inchangée ; replacement_alerts_resume envoie les avis encore
  -- pertinents au rétablissement. Lecture, candidature et sélection suivent
  -- leurs règles propres, inchangées.
  if not public.replacement_company_can_alert(v_job.company_id) then
    insert into public.replacement_cycle_events (cycle_id, kind, detail)
    values (v_cycle.id, 'alerts_withheld', jsonb_build_object('reason',
      case when public.company_dossier_valid(v_job.company_id) then 'company_suspended'
           else 'company_dossier_invalid' end));
    return 0;
  end if;
  if public.replacement_cycle_state(v_cycle, now()) <> 'open' then
    return 0;
  end if;

  if v_cycle.kind = 'remaining_days' then
    -- Lot 17d-4c : journées figées et montant fixe du contrat proposé.
    select count(*)::integer, max(d.starts_at) into v_n, v_last
    from public.replacement_cycle_days d where d.cycle_id = v_cycle.id;
    v_when_fr := case when v_n > 1
      then v_n || ' journées restantes, du ' || to_char(v_cycle.starts_at at time zone 'Africa/Douala', 'DD/MM/YYYY à HH24:MI')
           || ' au ' || to_char(v_last at time zone 'Africa/Douala', 'DD/MM/YYYY')
      else 'le ' || to_char(v_cycle.starts_at at time zone 'Africa/Douala', 'DD/MM/YYYY à HH24:MI') end;
    v_when_en := case when v_n > 1
      then v_n || ' remaining days from ' || to_char(v_cycle.starts_at at time zone 'Africa/Douala', 'YYYY-MM-DD at HH24:MI')
           || ' to ' || to_char(v_last at time zone 'Africa/Douala', 'YYYY-MM-DD')
      else 'on ' || to_char(v_cycle.starts_at at time zone 'Africa/Douala', 'YYYY-MM-DD at HH24:MI') end;
    v_pay_fr := ' Contrat de remplacement limité à ces journées, montant fixe : '
      || replace(to_char(v_cycle.contract_pay, 'FM999,999,999,990'), ',', ' ') || ' F CFA.';
    v_pay_en := ' Replacement contract limited to these days, fixed amount: '
      || to_char(v_cycle.contract_pay, 'FM999,999,999,990') || ' CFA francs.';
  else
    v_when_fr := case when v_cycle.job_day_id is not null
      then 'le ' || to_char(v_cycle.starts_at at time zone 'Africa/Douala', 'DD/MM/YYYY à HH24:MI')
      else 'à partir du ' || to_char(v_cycle.starts_at at time zone 'Africa/Douala', 'DD/MM/YYYY à HH24:MI') end;
    v_when_en := case when v_cycle.job_day_id is not null
      then 'on ' || to_char(v_cycle.starts_at at time zone 'Africa/Douala', 'YYYY-MM-DD at HH24:MI')
      else 'from ' || to_char(v_cycle.starts_at at time zone 'Africa/Douala', 'YYYY-MM-DD at HH24:MI') end;
  end if;
  v_close_fr := to_char(v_cycle.closes_at at time zone 'Africa/Douala', 'DD/MM/YYYY à HH24:MI');
  v_close_en := to_char(v_cycle.closes_at at time zone 'Africa/Douala', 'YYYY-MM-DD at HH24:MI');

  insert into public.replacement_cycle_notices (cycle_id, user_id, kind)
  values (v_cycle.id, v_company_user, 'company_opened')
  on conflict do nothing;
  get diagnostics v_rows = row_count;
  if v_rows > 0 then
    perform public.incident_notify(v_company_user,
      'Recrutement de remplacement ouvert', 'Replacement recruitment open',
      'Une place s''est libérée sur « ' || v_job.title || ' » (' || v_when_fr
        || '). Vous pouvez sélectionner un candidat qui confirme son intérêt jusqu''au '
        || v_close_fr || ' (heure de Douala).' || v_pay_fr,
      'A place became free on "' || v_job.title || '" (' || v_when_en
        || '). You can select a candidate who confirms their interest until '
        || v_close_en || ' (Douala time).' || v_pay_en,
      jsonb_build_object('kind', 'replacement_cycle', 'job_id', v_job.id,
                         'cycle_id', v_cycle.id, 'href', '/company/jobs/' || v_job.id));
  end if;

  -- Destinataires (ANN-14) : candidature en attente non sélectionnée, ou
  -- refusée par l'entreprise, sur la portée, encore éligible et disponible.
  for r in
    select distinct cp.id as candidate_id, cp.user_id
    from public.job_applications a
    join public.candidate_profiles cp on cp.id = a.candidate_id
    where a.replacement_cycle_id is null
      and public.replacement_scope_matches(v_cycle, a.job_id, a.job_day_id)
      and a.status in ('pending', 'shortlisted', 'rejected')
      and not exists (select 1 from public.job_applications x
                      where x.replacement_cycle_id = v_cycle.id and x.candidate_id = cp.id)
      and public.replacement_candidate_blocker(cp.id, v_cycle) is null
    order by cp.id
  loop
    -- Intention d'e-mail : préférence active au moment de l'avis (aucun
    -- consentement rétroactif). Une lecture en échec ne doit ni bloquer le
    -- désistement ni perdre l'intention : elle est alors posée, et la
    -- préférence est revérifiée avant tout envoi.
    begin
      v_intent := public.replacement_email_wanted(r.user_id);
    exception when others then
      v_intent := true;
    end;
    insert into public.replacement_cycle_notices (cycle_id, user_id, kind, email_intent)
    values (v_cycle.id, r.user_id, 'candidate_alert', coalesce(v_intent, false))
    on conflict do nothing;
    get diagnostics v_rows = row_count;
    if v_rows > 0 then
      v_count := v_count + 1;
      perform public.incident_notify(r.user_id,
        'Une place s''est libérée', 'A place became free',
        '« ' || v_job.title || ' » : une place est de nouveau disponible (' || v_when_fr
          || ', heure de Douala). Si elle vous intéresse toujours, confirmez votre intérêt avant le '
          || v_close_fr || ' : l''entreprise choisit parmi les candidats qui confirment. '
          || 'Votre ancienne candidature n''est pas réactivée.' || v_pay_fr,
        '"' || v_job.title || '": a place is available again (' || v_when_en
          || ', Douala time). If you are still interested, confirm your interest before '
          || v_close_en || ': the company chooses among the candidates who confirm. '
          || 'Your previous application is not reactivated.' || v_pay_en,
        jsonb_build_object('kind', 'replacement_cycle', 'job_id', v_job.id,
                           'cycle_id', v_cycle.id, 'href', '/jobs/' || v_job.id));
      if coalesce(v_intent, false) then
        -- Mise en file isolée : un échec annule seulement ce bloc.
        begin
          insert into public.replacement_email_outbox (cycle_id, user_id, kind)
          values (v_cycle.id, r.user_id, 'candidate_alert')
          on conflict do nothing;
        exception when others then
          begin
            insert into public.replacement_cycle_events (cycle_id, kind, detail)
            values (v_cycle.id, 'email_enqueue_failed', jsonb_build_object('sqlstate', sqlstate));
          exception when others then
            null; -- l'intention reste dans replacement_cycle_notices
          end;
        end;
      end if;
    end if;
  end loop;

  insert into public.replacement_cycle_events (cycle_id, kind, detail)
  values (v_cycle.id, 'alerts_sent', jsonb_build_object('candidates', v_count));
  return v_count;
end;
$$;
revoke all on function public.replacement_cycle_alert(uuid) from public, anon, authenticated, service_role;

-- Reprise de 20261129120000 : journées figées d'un cycle « remaining_days »
-- (paramètres publics, figés à la première tentative par la file). « kind »
-- ([UV] 2026-11-27) : l'e-mail précise alors que le remplacement ne concerne
-- que ces journées et renvoie à l'offre pour le montant (aucun montant).
create or replace function public.replacement_email_render(p_outbox public.replacement_email_outbox)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'locale', coalesce((select u.locale::text from public.users u where u.id = p_outbox.user_id), 'fr'),
    'job_id', j.id,
    'title', j.title,
    'city', j.city,
    'closes_at', c.closes_at,
    'kind', c.kind,
    'days', case
      when c.kind = 'remaining_days' then
        (select jsonb_agg(jsonb_build_object('starts_at', d.starts_at, 'ends_at', d.ends_at) order by d.starts_at)
         from public.replacement_cycle_days d where d.cycle_id = c.id)
      when c.job_day_id is not null then
        (select jsonb_agg(jsonb_build_object('starts_at', d.starts_at, 'ends_at', d.ends_at))
         from public.job_days d where d.id = c.job_day_id)
      else
        (select jsonb_agg(jsonb_build_object('starts_at', e.starts_at, 'ends_at', e.ends_at) order by e.starts_at)
         from public.job_effective_days(j.id) e)
      end)
  from public.replacement_cycles c
  join public.jobs j on j.id = c.job_id
  where c.id = p_outbox.cycle_id;
$$;
revoke all on function public.replacement_email_render(public.replacement_email_outbox) from public, anon, authenticated, service_role;
