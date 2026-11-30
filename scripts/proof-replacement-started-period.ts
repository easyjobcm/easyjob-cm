/**
 * Preuve lot 17d-4c — remplacement sur une période déjà commencée.
 * Décisions : ANN-19 (`[UV]` 2026-11-25, modalités `[UV]` 2026-11-27 :
 * journées abandonnées admissibles figées à l'ouverture, seuils depuis la
 * première d'entre elles, montant = floor(contrat source × minutes
 * remplacées ÷ minutes de la période), capacité par journée) ; ANN-14
 * (confirmation, contrôles à la sélection) ; ANN-20 ; ANN-08 ; MNT-01 ;
 * MNT-06 (montant reconnu du premier candidat inchangé).
 *
 * Fixtures en clé service ; désistements, confirmations et sélections par
 * les vraies RPC et routes sous des sessions réelles ; état relu en clé
 * service. Instants exacts : fonctions temporaires `proof_17d4c_*` (pile de
 * preuve) qui placent les journées à now() + décalage puis appellent la
 * vraie RPC dans la même transaction.
 *
 *   M. Exemple validé (50 000 XAF, 8 h + 8 h + 7 h + 5 h + 6 h ; J1 et J2
 *      réalisées) : J3–J5 → 26 470 XAF ; contrat du remplaçant limité aux
 *      journées figées, horaires du contrat source ; premier candidat
 *      inchangé (contrat, travail confirmé, montant reconnu) ; places de
 *      l'offre non doublées.
 *   T. Seuils : J3 à 4 h exactement (retenue) ; à 4 h − 1 µs (exclue : J4–J5
 *      → 16 176 XAF, ouverture et H−2 depuis J4) ; toutes trop proches
 *      (aucun cycle) ; fermeture à H−2 exactement (confirmation et
 *      sélection), 1 µs avant acceptées.
 *   G. Journées conservées : J4 seule abandonnée, J3 et J5 gardées.
 *   N. Horaires de nuit et différents (fin après minuit).
 *   O. Offre modifiée après la sélection : montant et horaires lus dans le
 *      contrat source, jamais dans l'offre.
 *   C. Dates annulées par l'entreprise : exclues à l'ouverture sans bloquer
 *      les autres ; annulation ultérieure d'une date figée → cycle fermé,
 *      ensemble inchangé, sélection refusée ; date hors de l'ensemble → sans
 *      effet.
 *   K. Plusieurs désistements : cycles, contrats sources et montants
 *      distincts ; capacité contrôlée par journée ; aucun dépassement.
 *   R. Concurrence : deux sélections pour la même place ; deux cycles pour
 *      une seule place restante ; même demande de désistement envoyée trois
 *      fois en même temps.
 *   W. ANN-20 : candidat à l'origine du désistement exclu ; candidat encore
 *      engagé ces jours-là exclu.
 *   E. Avis et e-mail (ANN-21) : journées et montant dans l'avis, intention
 *      d'e-mail en file avec les journées figées, aucun envoi.
 *   H. Hors périmètre : désistement partiel d'une période non commencée,
 *      annulation par l'entreprise.
 *   X. Droits : table des journées fermée, trace du montant figée,
 *      contrainte du montant.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { randomUUID } from "node:crypto";
import type { Database } from "@/lib/database.types";
import { readLocalDbUrl, readLocalProofEnv } from "./lib/local-supabase";
import { runSupabaseQuery } from "./lib/db-query";
import { approveCompanyDossier } from "./lib/verified-company";
import { insertJobWithDays, type FixtureDay } from "./lib/job-days-fixture";
import { appFetch } from "./lib/app-fetch";
import { signAndSelectHttp, signAndSelectRpc } from "./lib/sign-and-select";
import { purgeProofJobs } from "./lib/proof-purge";

type DB = SupabaseClient<Database>;
type Role = Database["public"]["Enums"]["user_role"];

const {
  supabaseUrl: SUPABASE_URL,
  anonKey: ANON_KEY,
  serviceKey: SERVICE_KEY,
  appUrl: APP_URL,
} = readLocalProofEnv();
const PROOF = "replacement-started-period";
const PROOF_PASSWORD = "Proof-L17d4c-started-01!";
const PROOF_USER_METADATA = { proofReplacementStarted: true };

const DB_URL = readLocalDbUrl();
function execSql(sql: string): string {
  const r = runSupabaseQuery(DB_URL, sql, { proof: PROOF });
  if (r.status !== 0) {
    throw new Error(`supabase db query : ${r.out.slice(0, 300)}`);
  }
  return r.stdout;
}

const serviceClient: DB = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false },
});
const serviceRpc = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false },
});
const anonClient: DB = createClient(SUPABASE_URL, ANON_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const SET_ACTOR = `
  perform set_config('request.jwt.claims',
    jsonb_build_object('sub', p_actor, 'role', 'authenticated')::text, true);
  perform set_config('request.jwt.claim.sub', p_actor::text, true);`;

const CYCLE_JSON = `jsonb_build_object(
    'id', c.id, 'kind', c.kind, 'starts_at', c.starts_at, 'closes_at', c.closes_at,
    'released', c.places_released, 'filled', c.places_filled, 'cancelled_at', c.cancelled_at,
    'remaining', public.replacement_cycle_remaining(c),
    'state', public.replacement_cycle_state(c, now()),
    'source_mission', c.source_mission_id, 'source_contract', c.source_contract_id,
    'source_pay', c.source_pay, 'minutes_replaced', c.minutes_replaced,
    'minutes_total', c.minutes_total, 'pay_exact', c.pay_exact,
    'contract_pay', c.contract_pay, 'rounding', c.pay_rounding, 'parent', c.parent_cycle_id,
    'opened_lead_s', extract(epoch from (c.starts_at - c.opened_at)),
    'days', (select coalesce(jsonb_agg(jsonb_build_object('date', d.day_date,
               'start', to_char(d.start_time, 'HH24:MI'), 'end', to_char(d.end_time, 'HH24:MI'),
               'minutes', d.planned_minutes, 'starts_at', d.starts_at) order by d.starts_at), '[]')
             from public.replacement_cycle_days d where d.cycle_id = c.id),
    'events', (select jsonb_agg(e.kind order by e.created_at) from public.replacement_cycle_events e where e.cycle_id = c.id),
    'opened', (select e.detail from public.replacement_cycle_events e where e.cycle_id = c.id and e.kind = 'opened'),
    'notices', (select jsonb_agg(jsonb_build_object('user', n.user_id, 'kind', n.kind, 'email', n.email_intent))
                from public.replacement_cycle_notices n where n.cycle_id = c.id))`;

const FUNCTIONS: Record<string, string> = {
  // Journées d'une mission (et de l'offre) placées à now() + décalage,
  // éventuellement réalisées (confirmées par code), puis désistement des
  // journées d'ordre p_cancel sous l'identité du candidat, dans la même
  // transaction. Les gardes d'horaires restent suspendues pendant l'appel
  // (elles recalculent le début depuis la date) : pile de preuve seulement.
  "proof_17d4c_case(uuid, uuid, uuid, interval[], boolean[], integer[])": `
create or replace function public.proof_17d4c_case(
  p_actor uuid, p_request uuid, p_mission uuid, p_offsets interval[], p_done boolean[], p_cancel integer[])
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_res jsonb; v_err text; r record; v_start timestamptz; v_end timestamptz; v_ids uuid[];
begin
  alter table public.job_days disable trigger trg_protect_job_day_writes;
  alter table public.mission_days disable trigger trg_protect_mission_day_writes;
  for r in
    select d.id, d.job_day_id, d.scheduled_start_time st, d.scheduled_end_time et,
           row_number() over (order by d.scheduled_date) as ord
    from public.mission_days d where d.mission_id = p_mission
  loop
    v_start := now() + p_offsets[r.ord];
    v_end := v_start + make_interval(mins => public.contract_day_minutes(r.st, r.et));
    update public.mission_days d set starts_at = v_start, ends_at = v_end,
      actual_start_time = case when p_done[r.ord] then v_start end,
      actual_end_time = case when p_done[r.ord] then v_end end,
      completion_source = case when p_done[r.ord] then 'code' end
    where d.id = r.id;
    update public.job_days d set starts_at = v_start, ends_at = v_end where d.id = r.job_day_id;
    if r.ord = any (coalesce(p_cancel, '{}'::integer[])) then
      v_ids := coalesce(v_ids, '{}'::uuid[]) || r.id;
    end if;
  end loop;
  alter table public.mission_days enable trigger trg_protect_mission_day_writes;
  if v_ids is not null then
    ${SET_ACTOR}
    begin
      select to_jsonb(x) into v_res from public.request_candidate_cancellation(
        p_request, v_ids, 'other', null, 'provided') x;
    exception when others then v_err := sqlerrm;
    end;
  end if;
  alter table public.job_days enable trigger trg_protect_job_day_writes;
  return jsonb_build_object('error', v_err, 'result', v_res,
    'cycles', (select coalesce(jsonb_agg(${CYCLE_JSON} order by c.opened_at), '[]')
               from public.replacement_cycles c where c.source_mission_id = p_mission));
end $$`,
  // Fermeture du cycle à now() + décalage, puis confirmation (candidat) ou
  // « Signer et sélectionner » (entreprise) dans la même transaction.
  "proof_17d4c_at(uuid, uuid, interval, text, uuid)": `
create or replace function public.proof_17d4c_at(
  p_actor uuid, p_cycle uuid, p_delta interval, p_action text, p_application uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_res jsonb; v_err text; v_hash text;
begin
  alter table public.replacement_cycles disable trigger trg_protect_replacement_cycles;
  update public.replacement_cycles c set closes_at = now() + p_delta,
    starts_at = now() + p_delta + interval '2 hours',
    opened_at = now() + p_delta - interval '3 hours' where c.id = p_cycle;
  alter table public.replacement_cycles enable trigger trg_protect_replacement_cycles;
  ${SET_ACTOR}
  begin
    if p_action = 'confirm' then
      select to_jsonb(x) into v_res from public.confirm_replacement_interest(p_cycle, true) x;
    else
      select p.terms_hash into v_hash from public.contract_selection_preview(p_application) p;
      select to_jsonb(x) into v_res from public.sign_and_select(p_application, coalesce(v_hash, '')) x;
    end if;
  exception when others then v_err := sqlerrm;
  end;
  return jsonb_build_object('error', v_err, 'result', v_res);
end $$`,
  "proof_17d4c_cycles(uuid)": `
create or replace function public.proof_17d4c_cycles(p_job uuid)
returns jsonb language sql security definer set search_path = '' as $$
  select coalesce(jsonb_agg(${CYCLE_JSON} order by c.opened_at), '[]')
  from public.replacement_cycles c where c.job_id = p_job;
$$`,
  // Offre modifiée après la sélection (montant, places) : gardes de l'offre
  // levées le temps de la seule écriture.
  "proof_17d4c_job(uuid, integer, integer)": `
create or replace function public.proof_17d4c_job(p_job uuid, p_pay integer, p_positions integer)
returns void language plpgsql security definer set search_path = '' as $$
begin
  alter table public.jobs disable trigger user;
  update public.jobs j set mission_pay_per_candidate = coalesce(p_pay, j.mission_pay_per_candidate),
    positions_available = coalesce(p_positions, j.positions_available) where j.id = p_job;
  alter table public.jobs enable trigger user;
end $$`,
  "proof_17d4c_occupancy(uuid)": `
create or replace function public.proof_17d4c_occupancy(p_job uuid)
returns jsonb language sql security definer set search_path = '' as $$
  select coalesce(jsonb_object_agg(x.d, public.replacement_day_occupancy(p_job, x.d)), '{}')
  from (select distinct d.scheduled_date d from public.mission_days d
        join public.missions m on m.id = d.mission_id where m.job_id = p_job) x;
$$`,
  // Paramètres de rendu de l'e-mail en file (aucun envoi).
  "proof_17d4c_render(uuid, uuid)": `
create or replace function public.proof_17d4c_render(p_cycle uuid, p_user uuid)
returns jsonb language sql security definer set search_path = '' as $$
  select jsonb_build_object('status', o.status, 'render', public.replacement_email_render(o))
  from public.replacement_email_outbox o where o.cycle_id = p_cycle and o.user_id = p_user;
$$`,
  // Contrainte du montant : un cycle au montant non conforme est refusé,
  // même écrit par le propriétaire des tables.
  "proof_17d4c_bad_amount(uuid, integer)": `
create or replace function public.proof_17d4c_bad_amount(p_cycle uuid, p_pay integer)
returns text language plpgsql security definer set search_path = '' as $$
declare c public.replacement_cycles;
begin
  select * into c from public.replacement_cycles x where x.id = p_cycle;
  begin
    insert into public.replacement_cycles (job_id, company_id, starts_at, closes_at, places_released, kind,
      source_mission_id, source_cancellation_id, source_application_id, source_contract_id,
      source_pay, minutes_replaced, minutes_total, pay_exact, contract_pay, pay_rounding)
    values (c.job_id, c.company_id, c.starts_at, c.closes_at, 1, 'remaining_days',
      c.source_mission_id, gen_random_uuid(), c.source_application_id, c.source_contract_id,
      c.source_pay, c.minutes_replaced, c.minutes_total, c.pay_exact, p_pay, c.pay_rounding);
  exception when others then return sqlstate;
  end;
  raise exception 'proof_17d4c_bad_amount: insert accepted';
end $$`,
  // Arbitrage 1 : remplacements non ouverts (montant nul), lecture brute.
  "proof_17d4c_refusals(uuid)": `
create or replace function public.proof_17d4c_refusals(p_job uuid)
returns jsonb language sql security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('cancellation', r.cancellation_id, 'mission', r.mission_id,
    'reason', r.reason, 'detail', r.detail, 'parent', r.parent_cycle_id,
    'source_contract', r.source_contract_id) order by r.created_at), '[]')
  from public.replacement_open_refusals r where r.job_id = p_job;
$$`,
  // Motif de blocage d'un candidat pour un cycle donné (ANN-20, arbitrage 3).
  "proof_17d4c_blocker(uuid, uuid)": `
create or replace function public.proof_17d4c_blocker(p_candidate uuid, p_cycle uuid)
returns text language sql security definer set search_path = '' as $$
  select public.replacement_candidate_blocker(p_candidate, c)
  from public.replacement_cycles c where c.id = p_cycle;
$$`,
  // Sélections tenues ouvertes (concurrence) : la seconde transaction
  // attend le verrou de l'offre, puis relit l'état validé.
  "proof_17d4c_select_hold(uuid, uuid, double precision)": `
create or replace function public.proof_17d4c_select_hold(
  p_actor uuid, p_application uuid, p_sleep double precision)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_res jsonb; v_err text; v_hash text;
begin
  ${SET_ACTOR}
  begin
    select p.terms_hash into v_hash from public.contract_selection_preview(p_application) p;
    perform pg_sleep(p_sleep);
    select to_jsonb(x) into v_res from public.sign_and_select(p_application, coalesce(v_hash, '')) x;
  exception when others then v_err := sqlerrm;
  end;
  return jsonb_build_object('error', v_err, 'result', v_res);
end $$`,
};
const DROP_ALL = Object.keys(FUNCTIONS).map(
  (f) => `drop function if exists public.${f}`,
);

function installFunctions() {
  for (const sql of DROP_ALL) execSql(sql);
  for (const [sig, sql] of Object.entries(FUNCTIONS)) {
    execSql(sql);
    execSql(
      `revoke all on function public.${sig} from public, anon, authenticated`,
    );
    execSql(`grant execute on function public.${sig} to service_role`);
  }
  execSql("notify pgrst, 'reload schema'");
}

async function proofRpc<T>(
  fn: string,
  args: Record<string, unknown>,
): Promise<T> {
  const end = Date.now() + 15_000;
  for (;;) {
    const { data, error } = await serviceRpc.rpc(fn, args);
    if (!error) return data as T;
    if (Date.now() > end || !/schema cache|function/i.test(error.message)) {
      throw new Error(`${fn}: ${error.message}`);
    }
    await new Promise((r) => setTimeout(r, 200));
  }
}

// ─── Sessions réelles ─────────────────────────────────────────────
type CookieEntry = { name: string; value: string };
type Session = { client: DB; cookie: string; userId: string };

async function realSession(email: string): Promise<Session> {
  const jar = new Map<string, string>();
  const client = createServerClient<Database>(SUPABASE_URL, ANON_KEY, {
    cookies: {
      getAll: (): CookieEntry[] =>
        [...jar.entries()].map(([name, value]) => ({ name, value })),
      setAll: (entries) => {
        for (const { name, value } of entries) {
          if (value === "" || value === "0") jar.delete(name);
          else jar.set(name, value);
        }
      },
    },
    auth: { autoRefreshToken: false },
  });
  const { data, error } = await client.auth.signInWithPassword({
    email,
    password: PROOF_PASSWORD,
  });
  if (error || !data.session) {
    throw new Error(`signInWithPassword(${email}) : ${error?.message}`);
  }
  const cookie = [...jar.entries()]
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
  return { client, cookie, userId: data.user.id };
}

let passCount = 0;
let failCount = 0;
function report(name: string, ok: boolean, detail?: unknown) {
  if (ok) passCount += 1;
  else failCount += 1;
  console.log(
    `${ok ? "✅" : "❌"} ${name}${
      detail !== undefined && !ok ? `\n     ${JSON.stringify(detail)}` : ""
    }`,
  );
}

async function createAccount(email: string, role: Role): Promise<string> {
  const { data: created, error } = await serviceClient.auth.admin.createUser({
    email,
    password: PROOF_PASSWORD,
    email_confirm: true,
    user_metadata: PROOF_USER_METADATA,
    app_metadata: { role, phone_verified: true },
  });
  if (error || !created.user) throw new Error(`user: ${error?.message}`);
  const id = created.user.id;
  const { error: rowErr } = await serviceClient.from("users").insert({
    id,
    email,
    phone:
      role === "candidate"
        ? `+2376995${String(Math.floor(Math.random() * 1e5)).padStart(5, "0")}`
        : null,
    role,
    is_verified: role === "candidate",
    phone_verified: true,
    is_active: true,
    locale: "fr",
  });
  if (rowErr) throw new Error(`users insert: ${rowErr.message}`);
  return id;
}

async function createCompany(userId: string, name: string): Promise<string> {
  const { data, error } = await serviceClient
    .from("company_profiles")
    .insert({
      user_id: userId,
      company_name: name,
      city: "Douala",
      address: "Rue de la preuve",
      onboarding_status: "completed",
      verification_status: "verified",
      niu: `M4C${String(Date.now()).slice(-9)}${name.length}`,
      contact_email: `contact-${userId.slice(0, 8)}@proof.easyjob.cm`,
    })
    .select("id")
    .single();
  if (error || !data) throw new Error(`company insert: ${error?.message}`);
  await approveCompanyDossier(serviceClient, data.id);
  return data.id;
}

async function createCandidate(userId: string, firstName: string) {
  const { data, error } = await serviceClient
    .from("candidate_profiles")
    .insert({
      user_id: userId,
      first_name: firstName,
      last_name: "Ngono",
      date_of_birth: "1996-05-04",
      city: "Douala",
      address: "Bonamoussadi, rue privée",
      latitude: 4.07,
      longitude: 9.75,
      bio: "Candidat de preuve du lot 17d-4c.",
      cni_number: `CNI4C${String(Math.floor(Math.random() * 1e6)).padStart(6, "0")}`,
      cni_front_url: `${userId}/cni-front.jpg`,
      cni_back_url: `${userId}/cni-back.jpg`,
      cni_selfie_url: `${userId}/cni-selfie.jpg`,
      cni_verified: "verified",
      cni_expires_at: "2033-01-01",
      momo_provider: "mtn",
      momo_number: "+237677172174",
      momo_verified: true,
      onboarding_status: "completed",
      onboarding_step: 6,
      profile_completion_pct: 100,
    })
    .select("id")
    .single();
  if (error || !data) throw new Error(`candidate insert: ${error?.message}`);
  return data.id;
}

async function cleanAccounts(ids: string[]) {
  if (ids.length === 0) return;
  purgeProofJobs(PROOF, { userIds: ids });
  await serviceClient.from("audit_logs").delete().in("actor_id", ids);
  await serviceClient.from("candidate_profiles").delete().in("user_id", ids);
  await serviceClient.from("notifications").delete().in("user_id", ids);
  await serviceClient.from("company_profiles").delete().in("user_id", ids);
  await serviceClient.from("users").delete().in("id", ids);
  for (const id of ids) {
    await serviceClient.auth.admin.deleteUser(id).catch(() => {});
  }
}

async function cleanStaleProofs() {
  for (const sql of DROP_ALL) execSql(sql);
  const { data: page } = await serviceClient.auth.admin.listUsers({
    page: 1,
    perPage: 1000,
  });
  await cleanAccounts(
    (page?.users ?? [])
      .filter((u) => u.user_metadata?.proofReplacementStarted === true)
      .map((u) => u.id),
  );
}

type HttpResult = { status: number; body: Record<string, unknown> };
async function http(
  method: "GET" | "POST",
  url: string,
  cookie: string | null,
  json?: unknown,
): Promise<HttpResult> {
  const headers: Record<string, string> = {};
  if (cookie) headers.Cookie = cookie;
  if (json !== undefined) headers["Content-Type"] = "application/json";
  const res = await appFetch(`${APP_URL}${url}`, {
    method,
    headers,
    body: json !== undefined ? JSON.stringify(json) : undefined,
    redirect: "manual",
  });
  const text = await res.text();
  let body: Record<string, unknown> = {};
  try {
    body = JSON.parse(text) as Record<string, unknown>;
  } catch {
    body = {};
  }
  return { status: res.status, body };
}

type CycleDay = {
  date: string;
  start: string;
  end: string;
  minutes: number;
  starts_at: string;
};
type CycleView = {
  id: string;
  kind: string;
  starts_at: string;
  closes_at: string;
  released: number;
  filled: number;
  cancelled_at: string | null;
  remaining: number;
  state: string;
  source_mission: string;
  source_contract: string;
  source_pay: number;
  minutes_replaced: number;
  minutes_total: number;
  pay_exact: number;
  contract_pay: number;
  rounding: string;
  parent: string | null;
  opened_lead_s: number;
  days: CycleDay[];
  events: string[] | null;
  opened: {
    excluded: { date: string; reason: string }[];
    days: number;
    parent_cycle_id?: string | null;
    successor_before_start?: boolean;
  } | null;
  notices: { user: string; kind: string; email: boolean }[] | null;
};
type CaseRes = {
  error: string | null;
  result: Record<string, unknown> | null;
  cycles: CycleView[];
};
type AtRes = { error: string | null; result: Record<string, unknown> | null };
type Refusal = {
  cancellation: string;
  mission: string;
  reason: string;
  parent: string | null;
  source_contract: string | null;
  detail: {
    contract_pay: number;
    pay_exact: number;
    source_pay: number;
    minutes_replaced: number;
    minutes_total: number;
    days: number;
    rounding: string;
  };
};
type ContractData = {
  mission_pay_per_candidate: number;
  day_count: number;
  days: { date: string; start_time: string; end_time: string }[];
  replacement?: { kind: string; cycle_id: string; pay_rounding: string };
};

const H = (h: number) => `${h} hours`;

async function main() {
  await cleanStaleProofs();
  const suffix = Date.now();
  const mail = (k: string) => `l17d4c-${k}+${suffix}@proof.easyjob.cm`;
  const ids: string[] = [];

  try {
    installFunctions();
    const keys = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"] as const;
    type K = (typeof keys)[number];
    const idCo = await createAccount(mail("co"), "company");
    const uidList = await Promise.all(
      keys.map((k) => createAccount(mail(k), "candidate")),
    );
    ids.push(idCo, ...uidList);
    const uid = Object.fromEntries(
      keys.map((k, i) => [k, uidList[i]]),
    ) as Record<K, string>;
    const co = await createCompany(idCo, "Salons Bonapriso");
    const prof = Object.fromEntries(
      await Promise.all(
        keys.map(async (k) => [
          k,
          await createCandidate(uid[k], k.toUpperCase()),
        ]),
      ),
    ) as Record<K, string>;
    const sess = Object.fromEntries(
      await Promise.all(
        ["co", ...keys].map(async (k) => [k, await realSession(mail(k))]),
      ),
    ) as Record<string, Session>;
    const CO = sess.co;

    // Dates distinctes par offre (un candidat ne tient pas deux engagements
    // au même créneau) ; horaires réels lus dans le contrat.
    let week = 0;
    const EXAMPLE: [string, string][] = [
      ["08:00", "16:00"],
      ["08:00", "16:00"],
      ["08:00", "15:00"],
      ["08:00", "13:00"],
      ["08:00", "14:00"],
    ];
    const periodJob = async (
      title: string,
      hours: [string, string][] = EXAMPLE,
      pay = 50000,
      positions = 1,
    ) => {
      week += 1;
      const base = Date.UTC(2099, 4, 1) + week * 10 * 86_400_000;
      const days: FixtureDay[] = hours.map(([s, e], i) => ({
        date: new Date(base + i * 86_400_000).toISOString().slice(0, 10),
        start_time: s,
        end_time: e,
      }));
      return insertJobWithDays(
        serviceClient,
        {
          description: "Preuve 17d-4c.",
          address: "Rue Njo-Njo",
          city: "Douala",
          title,
          company_id: co,
          mission_pay_per_candidate: pay,
          positions_available: positions,
        },
        days,
        "full_period",
      );
    };
    const apply = async (k: K, jobId: string) => {
      const { data, error } = await sess[k].client.rpc("apply_to_job", {
        p_job_id: jobId,
      });
      if (error || !data) throw new Error(`apply ${k}: ${error?.message}`);
      return data.id;
    };
    const select = async (appId: string) => {
      const r = await signAndSelectRpc(CO.client, appId);
      if (r.error) throw new Error(`select: ${r.error.message}`);
      return (r.data as { mission_id: string }[])[0].mission_id;
    };
    const missionDays = async (missionId: string) =>
      (
        await serviceClient
          .from("mission_days")
          .select(
            "id, scheduled_date, scheduled_start_time, scheduled_end_time",
          )
          .eq("mission_id", missionId)
          .order("scheduled_date")
      ).data!;
    // J1 et J2 réalisées dans le passé ; J3, J4, J5 à +10 h, +34 h, +58 h,
    // décalées de 300 h par offre : un même candidat n'a jamais deux
    // engagements proches sur deux offres de la preuve (marge de 3 h).
    const PAST_DONE = [H(-50), H(-26)];
    let slotNo = 0;
    const future = (...hours: number[]) => {
      slotNo += 1;
      return hours.map((h) => H(h + slotNo * 300));
    };
    const placeCancel = (
      k: K,
      missionId: string,
      offsets: string[],
      done: boolean[],
      cancel: number[] | null,
      request = randomUUID(),
    ) =>
      proofRpc<CaseRes>("proof_17d4c_case", {
        p_actor: uid[k],
        p_request: request,
        p_mission: missionId,
        p_offsets: offsets,
        p_done: done,
        p_cancel: cancel,
      });
    const cycles = (jobId: string) =>
      proofRpc<CycleView[]>("proof_17d4c_cycles", { p_job: jobId });
    const confirm = (k: K, cycleId: string) =>
      http(
        "POST",
        `/api/replacement-cycles/${cycleId}/interest`,
        sess[k].cookie,
        { consent: true },
      );
    const cycleApp = async (cycleId: string, k: K) =>
      (
        await serviceClient
          .from("job_applications")
          .select("*")
          .eq("replacement_cycle_id", cycleId)
          .eq("candidate_id", prof[k])
          .maybeSingle()
      ).data;
    const appRow = async (id: string) =>
      (
        await serviceClient
          .from("job_applications")
          .select("*")
          .eq("id", id)
          .single()
      ).data!;
    const contractOf = async (appId: string) =>
      (
        await serviceClient
          .from("contracts")
          .select("id, contract_data, terms_hash, contract_template")
          .eq("application_id", appId)
          .single()
      ).data!;
    const jobRow = async (jobId: string) =>
      (
        await serviceClient
          .from("jobs")
          .select("positions_filled, positions_available")
          .eq("id", jobId)
          .single()
      ).data!;
    const acquired = async (k: K, missionId: string) =>
      (
        await sess[k].client.rpc("mission_acquired_amount", {
          p_mission_id: missionId,
        })
      ).data as {
        acquired_exact: number;
        contract_pay: number;
        planned_minutes_total: number;
        realized_minutes: number;
      } | null;
    const notifs = async (userId: string, jobId: string) =>
      (
        (
          await serviceClient
            .from("notifications")
            .select("title, body, data")
            .eq("user_id", userId)
        ).data ?? []
      ).filter((n) => {
        const d = n.data as { kind?: string; job_id?: string } | null;
        return d?.kind === "replacement_cycle" && d.job_id === jobId;
      });
    const notesOfKind = async (userId: string, jobId: string, kind: string) =>
      (
        (
          await serviceClient
            .from("notifications")
            .select("title, body, data")
            .eq("user_id", userId)
        ).data ?? []
      ).filter((n) => {
        const d = n.data as { kind?: string; job_id?: string } | null;
        return d?.kind === kind && d.job_id === jobId;
      });
    const blocker = (k: K, cycleId: string) =>
      proofRpc<string | null>("proof_17d4c_blocker", {
        p_candidate: prof[k],
        p_cycle: cycleId,
      });
    const refusals = (jobId: string) =>
      proofRpc<Refusal[]>("proof_17d4c_refusals", { p_job: jobId });
    const sameDays = (got: CycleDay[], want: [string, string, number][]) =>
      got.length === want.length &&
      got.every(
        (d, i) =>
          d.start === want[i][0] &&
          d.end === want[i][1] &&
          d.minutes === want[i][2],
      );

    // ── M. Exemple validé ─────────────────────────────────────────
    let mainCycle: CycleView | null = null;
    let mainJob = "";
    let mainAppA = "";
    let mainMissionA = "";
    {
      const job = await periodJob("Salon de l'auto (exemple validé)");
      const F = future(10, 34, 58);
      mainJob = job.jobId;
      const appA = await apply("a", job.jobId);
      const appB = await apply("b", job.jobId);
      const appC = await apply("c", job.jobId);
      // C refusé par l'entreprise : destinataire d'ANN-14 avec confirmation.
      await serviceClient
        .from("job_applications")
        .update({ status: "rejected" })
        .eq("id", appC);
      // B active les alertes e-mail (ANN-21) avant le désistement.
      await sess.b.client.rpc("set_replacement_email_alerts", {
        p_enabled: true,
        p_consent_version: "replacement-email-v1",
      });
      const mA = await select(appA);
      mainAppA = appA;
      mainMissionA = mA;
      const contractA0 = await contractOf(appA);
      const filled0 = (await jobRow(job.jobId)).positions_filled;
      await placeCancel(
        "a",
        mA,
        [...PAST_DONE, ...F],
        [true, true, false, false, false],
        null,
      );
      const acquired0 = await acquired("a", mA);
      // Offre modifiée après la sélection : le montant du contrat source fait foi.
      await proofRpc("proof_17d4c_job", {
        p_job: job.jobId,
        p_pay: 90000,
        p_positions: null,
      });
      const r = await placeCancel(
        "a",
        mA,
        [...PAST_DONE, ...F],
        [true, true, false, false, false],
        [3, 4, 5],
      );
      const [c] = r.cycles;
      mainCycle = c;
      report(
        "M1 J3–J5 abandonnées (J1, J2 réalisées) : cycle « journées restantes », trois journées figées aux horaires du contrat",
        !r.error &&
          r.cycles.length === 1 &&
          c.kind === "remaining_days" &&
          sameDays(c.days, [
            ["08:00", "15:00", 420],
            ["08:00", "13:00", 300],
            ["08:00", "14:00", 360],
          ]) &&
          c.released === 1 &&
          c.state === "open",
        r,
      );
      report(
        "M2 montant : floor(50 000 × 1 080 ÷ 2 040) = 26 470 XAF, un seul arrondi tracé (valeur exacte 26 470,588235), contrat source lu (offre modifiée à 90 000 sans effet)",
        c.source_pay === 50000 &&
          c.minutes_replaced === 1080 &&
          c.minutes_total === 2040 &&
          Number(c.pay_exact) === 26470.588235 &&
          c.contract_pay === 26470 &&
          c.rounding === "floor_total_once" &&
          c.source_contract === contractA0.id,
        c,
      );
      report(
        "M3 fenêtre : début = J3, fermeture à H−2 de J3 ; ouverture tracée sans journée exclue",
        Date.parse(c.starts_at) === Date.parse(c.days[0].starts_at) &&
          Date.parse(c.starts_at) - Date.parse(c.closes_at) === 7_200_000 &&
          (c.opened?.excluded ?? []).length === 0 &&
          c.opened?.days === 3,
        c,
      );
      const aAfter = await appRow(appA);
      report(
        "M4 premier candidat : candidature toujours sélectionnée, place de l'offre non libérée (positions_filled inchangé)",
        aAfter.status === "selected" &&
          (await jobRow(job.jobId)).positions_filled === filled0,
        { status: aAfter.status, filled0 },
      );
      // E. Avis et e-mail.
      const nB = await notifs(uid.b, job.jobId);
      const nC = await notifs(uid.c, job.jobId);
      const nCo = await notifs(idCo, job.jobId);
      report(
        "E1 avis : B (en attente) et C (refusé) prévenus une fois, journées et montant fixe nommés (FR), entreprise prévenue ; A non prévenu",
        nB.length === 1 &&
          nC.length === 1 &&
          nCo.length === 1 &&
          /3 journées restantes/.test(nB[0].body as string) &&
          /26 470 F CFA/.test(nB[0].body as string) &&
          (await notifs(uid.a, job.jobId)).length === 0,
        { nB, nC },
      );
      const render = await proofRpc<{
        status: string;
        render: { kind?: string; days: { starts_at: string }[] };
      } | null>("proof_17d4c_render", { p_cycle: c.id, p_user: uid.b });
      report(
        "E2 e-mail (ANN-21) : intention en file pour B seul (préférence active), journées figées et nature « remaining_days » dans le rendu ([UV] 2026-11-27), aucun envoi (en attente)",
        !!render &&
          render.status === "pending" &&
          render.render.days.length === 3 &&
          render.render.kind === "remaining_days" &&
          Date.parse(render.render.days[0].starts_at) ===
            Date.parse(c.days[0].starts_at) &&
          (c.notices ?? []).filter((n) => n.email).length === 1,
        { render, notices: c.notices },
      );
      // W. ANN-20 et lecture publique.
      const { data: viewA } = await sess.a.client.rpc(
        "job_replacement_cycles",
        { p_job_id: job.jobId },
      );
      const { data: viewB } = await sess.b.client.rpc(
        "job_replacement_cycles",
        { p_job_id: job.jobId },
      );
      const ownTry = await confirm("a", c.id);
      report(
        "W1 candidat à l'origine du désistement : motif replacement_own_withdrawal, confirmation refusée (403), aucune ligne",
        viewA?.[0]?.my_blocker === "replacement_own_withdrawal" &&
          ownTry.status === 403 &&
          ownTry.body.code === "replacement_own_withdrawal" &&
          !(await cycleApp(c.id, "a")),
        { viewA, ownTry },
      );
      report(
        "M5 lecture avant consentement : journées figées et montant fixe présentés au candidat",
        viewB?.[0]?.kind === "remaining_days" &&
          viewB?.[0]?.contract_pay === 26470 &&
          Array.isArray(viewB?.[0]?.days) &&
          (viewB?.[0]?.days as unknown[]).length === 3 &&
          viewB?.[0]?.my_blocker === null,
        viewB,
      );
      const cfB = await confirm("b", c.id);
      const cfC = await confirm("c", c.id);
      const rowB = (await cycleApp(c.id, "b"))!;
      const rowC = (await cycleApp(c.id, "c"))!;
      report(
        "M6 confirmations explicites liées au cycle (B en attente, C refusé) ; anciennes candidatures inchangées",
        cfB.status === 200 &&
          cfC.status === 200 &&
          rowB.interest_origin === "pending" &&
          rowC.interest_origin === "rejected" &&
          (await appRow(appB)).status === "pending" &&
          (await appRow(appC)).status === "rejected",
        { cfB, cfC },
      );
      // Aperçu puis « Signer et sélectionner » par la route.
      const preview = await CO.client.rpc("contract_selection_preview", {
        p_application_id: rowB.id,
      });
      const terms = preview.data?.[0]?.terms as unknown as ContractData;
      report(
        "M7 aperçu de l'entreprise : contrat limité à J3–J5, horaires du contrat source, 26 470 XAF, formalisé, marqué remplacement",
        !preview.error &&
          terms.mission_pay_per_candidate === 26470 &&
          terms.day_count === 3 &&
          terms.days.map((d) => `${d.start_time}-${d.end_time}`).join(",") ===
            "08:00:00-15:00:00,08:00:00-13:00:00,08:00:00-14:00:00" &&
          preview.data?.[0]?.contract_template === "formal" &&
          terms.replacement?.kind === "remaining_days" &&
          terms.replacement?.pay_rounding === "floor_total_once",
        { error: preview.error, terms },
      );
      const sel = await signAndSelectHttp(APP_URL, rowB.id, CO.cookie);
      const missionB = (
        sel.body.selection as { mission_id?: string } | undefined
      )?.mission_id;
      const daysB = missionB ? await missionDays(missionB) : [];
      const contractB = await contractOf(rowB.id);
      const cdB = contractB.contract_data as unknown as ContractData;
      const after = (await cycles(job.jobId))[0];
      report(
        "M8 sélection signée (route) : nouveau contrat de 26 470 XAF, mission de trois journées aux dates figées",
        sel.status === 200 &&
          cdB.mission_pay_per_candidate === 26470 &&
          daysB.length === 3 &&
          daysB.map((d) => d.scheduled_date).join(",") ===
            c.days.map((d) => d.date).join(",") &&
          daysB
            .map((d) => `${d.scheduled_start_time}-${d.scheduled_end_time}`)
            .join(",") ===
            "08:00:00-15:00:00,08:00:00-13:00:00,08:00:00-14:00:00",
        { sel: sel.status, body: sel.body, daysB },
      );
      const contractA1 = await contractOf(appA);
      const acquired1 = await acquired("a", mA);
      report(
        "M9 premier candidat inchangé : contrat identique (empreinte), montant reconnu 23 529,4118 XAF avant et après (MNT-06)",
        contractA1.terms_hash === contractA0.terms_hash &&
          JSON.stringify(contractA1.contract_data) ===
            JSON.stringify(contractA0.contract_data) &&
          Number(acquired0?.acquired_exact) === 23529.4118 &&
          Number(acquired1?.acquired_exact) === 23529.4118 &&
          acquired1?.realized_minutes === 960,
        { acquired0, acquired1 },
      );
      const repAcq = missionB ? await acquired("b", missionB) : null;
      const occ = await proofRpc<Record<string, number>>(
        "proof_17d4c_occupancy",
        { p_job: job.jobId },
      );
      report(
        "M10 aucun double comptage : places de l'offre inchangées après la sélection, cycle pourvu, une seule occupation par journée figée ; contrat du remplaçant sur 1 080 min",
        (await jobRow(job.jobId)).positions_filled === filled0 &&
          after.filled === 1 &&
          after.remaining === 0 &&
          after.state === "filled" &&
          c.days.every((d) => occ[d.date] === 1) &&
          repAcq?.contract_pay === 26470 &&
          repAcq?.planned_minutes_total === 1080,
        { after, occ, repAcq },
      );
      // C ne peut plus être sélectionné (place pourvue).
      const selC = await signAndSelectRpc(CO.client, rowC.id);
      report(
        "M11 seconde sélection refusée : place du cycle pourvue (no_positions), aucune écriture",
        selC.error?.message === "no_positions" &&
          (await appRow(rowC.id)).status === "pending",
        selC.error,
      );
      // X. Droits.
      const { data: anonDays, error: anonErr } = await anonClient
        .from("replacement_cycle_days")
        .select("cycle_id");
      const { data: authDays } = await sess.b.client
        .from("replacement_cycle_days")
        .select("cycle_id");
      const { error: svcIns } = await serviceClient
        .from("replacement_cycle_days")
        .insert({
          cycle_id: c.id,
          source_mission_day_id: (await missionDays(mA))[0].id,
          day_date: "2099-01-01",
          start_time: "08:00",
          end_time: "09:00",
          starts_at: new Date().toISOString(),
          ends_at: new Date(Date.now() + 3_600_000).toISOString(),
          planned_minutes: 60,
        });
      const { error: svcUpd } = await serviceClient
        .from("replacement_cycles")
        .update({ contract_pay: 50000 })
        .eq("id", c.id);
      report(
        "X1 journées figées et trace du montant : lecture fermée aux sessions, écriture refusée à la clé service",
        (!!anonErr || (anonDays ?? []).length === 0) &&
          (authDays ?? []).length === 0 &&
          !!svcIns &&
          !!svcUpd &&
          (await cycles(job.jobId))[0].contract_pay === 26470,
        { anonErr, svcIns, svcUpd },
      );
      const sqlstate = await proofRpc<string>("proof_17d4c_bad_amount", {
        p_cycle: c.id,
        p_pay: 26471,
      });
      report(
        "X2 contrainte du montant : un cycle à 26 471 XAF (arrondi non conforme) est refusé par la base",
        sqlstate === "23514",
        sqlstate,
      );
    }

    // ── T. Seuils ────────────────────────────────────────────────
    {
      // T1 : J3 à 4 h exactement → retenue (26 470).
      const job = await periodJob("Seuil 4 h exact");
      const mA = await select(await apply("d", job.jobId));
      const r = await placeCancel(
        "d",
        mA,
        [...PAST_DONE, H(4), H(28), H(52)],
        [true, true, false, false, false],
        [3, 4, 5],
      );
      const c = r.cycles[0];
      report(
        "T1 J3 à 4 h exactement : retenue (limite incluse), 26 470 XAF, ouverture 4 h avant",
        !r.error &&
          c?.days.length === 3 &&
          c.contract_pay === 26470 &&
          c.opened_lead_s === 14400,
        r,
      );
    }
    {
      // T2 : J3 à 4 h − 1 µs → exclue ; J4–J5 → 16 176 ; seuils depuis J4.
      const job = await periodJob("Seuil 4 h moins 1 µs");
      const mA = await select(await apply("e", job.jobId));
      const r = await placeCancel(
        "e",
        mA,
        [...PAST_DONE, "3 hours 59 minutes 59.999999 seconds", H(28), H(52)],
        [true, true, false, false, false],
        [3, 4, 5],
      );
      const c = r.cycles[0];
      report(
        "T2 J3 à 4 h − 1 µs : exclue sans bloquer J4–J5 ; floor(50 000 × 660 ÷ 2 040) = 16 176 XAF ; début et H−2 depuis J4",
        !r.error &&
          c?.days.length === 2 &&
          c.minutes_replaced === 660 &&
          c.contract_pay === 16176 &&
          Date.parse(c.starts_at) === Date.parse(c.days[0].starts_at) &&
          c.days[0].start === "08:00" &&
          c.days[0].minutes === 300 &&
          c.opened?.excluded?.[0]?.reason === "too_close",
        r,
      );
    }
    {
      // T3 : désistement à 3 h de J3 (exemple validé) : même résultat.
      const job = await periodJob("Désistement à 3 h");
      const mA = await select(await apply("f", job.jobId));
      const r = await placeCancel(
        "f",
        mA,
        [...PAST_DONE, H(3), H(27), H(51)],
        [true, true, false, false, false],
        [3, 4, 5],
      );
      report(
        "T3 exemple validé (désistement à 3 h de J3) : J4–J5 retenues, 16 176 XAF",
        !r.error &&
          r.cycles[0]?.contract_pay === 16176 &&
          r.cycles[0]?.days.length === 2,
        r,
      );
    }
    {
      // T4 : toutes les journées abandonnées à moins de 4 h → aucun cycle.
      const job = await periodJob("Tout trop proche", [
        ["08:00", "16:00"],
        ["08:00", "10:00"],
      ]);
      const mA = await select(await apply("g", job.jobId));
      const r = await placeCancel(
        "g",
        mA,
        [H(-26), "3 hours 59 minutes"],
        [true, false],
        [2],
      );
      report(
        "T4 seule journée abandonnée à moins de 4 h : désistement enregistré, aucun cycle",
        !r.error && r.cycles.length === 0 && !!r.result,
        r,
      );
    }
    {
      // T5 : fermeture à H−2 exacte (confirmation et sélection).
      const job = await periodJob("Fermeture H−2");
      const F = future(10, 34, 58);
      await apply("i", job.jobId);
      await apply("j", job.jobId);
      const mA = await select(await apply("h", job.jobId));
      const r = await placeCancel(
        "h",
        mA,
        [...PAST_DONE, ...F],
        [true, true, false, false, false],
        [3, 4, 5],
      );
      const c = r.cycles[0];
      const atClose = await proofRpc<AtRes>("proof_17d4c_at", {
        p_actor: uid.i,
        p_cycle: c.id,
        p_delta: "0 seconds",
        p_action: "confirm",
        p_application: null,
      });
      const before = await proofRpc<AtRes>("proof_17d4c_at", {
        p_actor: uid.i,
        p_cycle: c.id,
        p_delta: "1 microsecond",
        p_action: "confirm",
        p_application: null,
      });
      const cfJ = await proofRpc<AtRes>("proof_17d4c_at", {
        p_actor: uid.j,
        p_cycle: c.id,
        p_delta: "1 hour",
        p_action: "confirm",
        p_application: null,
      });
      const appI = (await cycleApp(c.id, "i"))!;
      const selAt = await proofRpc<AtRes>("proof_17d4c_at", {
        p_actor: idCo,
        p_cycle: c.id,
        p_delta: "0 seconds",
        p_action: "select",
        p_application: appI.id,
      });
      const selBefore = await proofRpc<AtRes>("proof_17d4c_at", {
        p_actor: idCo,
        p_cycle: c.id,
        p_delta: "1 microsecond",
        p_action: "select",
        p_application: appI.id,
      });
      report(
        "T5 fermeture à H−2 exactement : confirmation et sélection refusées (replacement_closed) ; 1 µs avant : acceptées",
        atClose.error === "replacement_closed" &&
          !before.error &&
          !cfJ.error &&
          selAt.error === "replacement_closed" &&
          !selBefore.error &&
          (await appRow(appI.id)).status === "selected",
        { atClose, before, selAt, selBefore },
      );
    }

    // ── G. Journées conservées ───────────────────────────────────
    {
      const job = await periodJob("Journées conservées");
      const F = future(10, 34, 58);
      const mA = await select(await apply("g", job.jobId));
      const r = await placeCancel(
        "g",
        mA,
        [...PAST_DONE, ...F],
        [true, true, false, false, false],
        [4],
      );
      const c = r.cycles[0];
      const mission = (
        await serviceClient
          .from("missions")
          .select("status")
          .eq("id", mA)
          .single()
      ).data!;
      const { data: view } = await sess.g.client.rpc("job_replacement_cycles", {
        p_job_id: job.jobId,
      });
      report(
        "G1 J4 seule abandonnée, J3 et J5 conservées : cycle sur J4 seule, floor(50 000 × 300 ÷ 2 040) = 7 352 XAF ; mission du premier candidat poursuivie",
        !r.error &&
          c?.days.length === 1 &&
          c.days[0].minutes === 300 &&
          c.contract_pay === 7352 &&
          mission.status !== "cancelled" &&
          view?.[0]?.my_blocker === "replacement_own_withdrawal",
        { r, mission },
      );
      // Second désistement de la même mission (J5) : second cycle distinct.
      const r2 = await placeCancel(
        "g",
        mA,
        [...PAST_DONE, ...F],
        [true, true, false, false, false],
        [5],
      );
      report(
        "G2 second désistement de la même mission (J5) : second cycle, journée et montant propres (8 823 XAF), premier cycle inchangé",
        !r2.error &&
          r2.cycles.length === 2 &&
          r2.cycles[0].contract_pay === 7352 &&
          r2.cycles[1].contract_pay === 8823 &&
          r2.cycles[1].days.length === 1 &&
          r2.cycles[1].days[0].minutes === 360,
        r2,
      );
    }

    // ── N. Nuit et horaires différents ───────────────────────────
    {
      const job = await periodJob(
        "Gardiennage de nuit",
        [
          ["22:00", "06:00"],
          ["20:00", "02:00"],
          ["22:00", "07:00"],
        ],
        45000,
      );
      const mA = await select(await apply("h", job.jobId));
      const r = await placeCancel(
        "h",
        mA,
        [H(-30), ...future(20, 44)],
        [true, false, false],
        [2, 3],
      );
      const c = r.cycles[0];
      report(
        "N1 nuit (fin après minuit) : 22:00–06:00 = 480, 20:00–02:00 = 360, 22:00–07:00 = 540 ; floor(45 000 × 900 ÷ 1 380) = 29 347 XAF",
        !r.error &&
          c?.minutes_total === 1380 &&
          sameDays(c.days, [
            ["20:00", "02:00", 360],
            ["22:00", "07:00", 540],
          ]) &&
          c.contract_pay === 29347,
        r,
      );
    }

    // ── C. Dates annulées par l'entreprise ───────────────────────
    {
      // Deux places : A (c) et Bsel (d). L'entreprise annule J4 (date
      // entière) avant le désistement ; A abandonne J3 et J5.
      const job = await periodJob("Dates annulées", EXAMPLE, 50000, 2);
      const appA = await apply("c", job.jobId);
      const appBsel = await apply("d", job.jobId);
      await apply("e", job.jobId);
      const mA = await select(appA);
      const mB = await select(appBsel);
      const F = future(10, 34, 58);
      const offsets = [...PAST_DONE, ...F];
      const done = [true, true, false, false, false];
      await placeCancel("d", mB, offsets, done, null);
      await placeCancel("c", mA, offsets, done, null);
      const dA = await missionDays(mA);
      const dB = await missionDays(mB);
      const c4 = await CO.client.rpc("request_company_cancellation", {
        p_request_id: randomUUID(),
        p_job_id: job.jobId,
        p_day_ids: [dA[3].id, dB[3].id],
        p_reason: "Le client final a annulé cette journée.",
        p_acknowledge_late: true,
      });
      // A désigne J3, J4 (annulée par l'entreprise) et J5. Si la base refuse
      // une journée déjà annulée, A désigne J3 et J5 : dans les deux cas J4
      // n'entre jamais dans l'ensemble.
      const withJ4 = await placeCancel("c", mA, offsets, done, [3, 4, 5]);
      const r = withJ4.error
        ? await placeCancel("c", mA, offsets, done, [3, 5])
        : withJ4;
      const c = r.cycles[0];
      report(
        "C1 J4 annulée par l'entreprise avant le désistement : jamais dans l'ensemble ; J3 et J5 retenues sans blocage, floor(50 000 × 780 ÷ 2 040) = 19 117 XAF",
        !c4.error &&
          !r.error &&
          c?.days.length === 2 &&
          !c.days.some((d) => d.date === dA[3].scheduled_date) &&
          c.contract_pay === 19117 &&
          c.state === "open" &&
          (withJ4.error
            ? true
            : c.opened?.excluded?.[0]?.reason === "company_cancelled"),
        { c4: c4.error, withJ4Error: withJ4.error, r },
      );
      console.log(
        `     (désistement incluant J4 annulée : ${withJ4.error ?? "accepté, J4 exclue"})`,
      );
      // Bsel encore engagé sur J3 et J5 : exclu (déjà sélectionné ces jours-là).
      const { data: viewD } = await sess.d.client.rpc(
        "job_replacement_cycles",
        { p_job_id: job.jobId },
      );
      report(
        "W2 candidat encore engagé sur les journées figées : motif already_selected",
        viewD?.[0]?.my_blocker === "already_selected",
        viewD,
      );
      const cfE = await confirm("e", c.id);
      const rowE = (await cycleApp(c.id, "e"))!;
      // Annulation ultérieure d'une date figée (J5 de Bsel) : cycle fermé.
      const c5 = await CO.client.rpc("request_company_cancellation", {
        p_request_id: randomUUID(),
        p_job_id: job.jobId,
        p_day_ids: [dB[4].id],
        p_reason: "Le client final a annulé cette journée.",
        p_acknowledge_late: true,
      });
      const after = (await cycles(job.jobId))[0];
      const selE = await signAndSelectRpc(CO.client, rowE.id);
      const cfLate = await confirm("f", c.id);
      const applicants = await CO.client.rpc("company_job_applicants", {
        p_job_id: job.jobId,
      });
      report(
        "C2 annulation ultérieure d'une date figée (J5) : cycle fermé (cancelled), ensemble inchangé (2 journées), sélection et confirmation refusées, état lu par l'entreprise",
        cfE.status === 200 &&
          !c5.error &&
          !!after.cancelled_at &&
          after.state === "cancelled" &&
          after.days.length === 2 &&
          selE.error?.message === "replacement_cancelled" &&
          (await appRow(rowE.id)).status === "pending" &&
          cfLate.body.code === "replacement_cancelled" &&
          (applicants.data ?? []).find((a) => a.application_id === rowE.id)
            ?.date_cancelled === true,
        { c5: c5.error, after, selE: selE.error, cfLate },
      );
    }
    {
      // C3 : date annulée HORS de l'ensemble, après l'ouverture → sans effet.
      const job = await periodJob("Date hors ensemble", EXAMPLE, 50000, 2);
      const mA = await select(await apply("f", job.jobId));
      const mB = await select(await apply("g", job.jobId));
      const F = future(10, 34, 58);
      const offsets = [...PAST_DONE, ...F];
      const done = [true, true, false, false, false];
      await placeCancel("g", mB, offsets, done, null);
      const r = await placeCancel("f", mA, offsets, done, [5]);
      const dA = await missionDays(mA);
      const dB = await missionDays(mB);
      const c4 = await CO.client.rpc("request_company_cancellation", {
        p_request_id: randomUUID(),
        p_job_id: job.jobId,
        p_day_ids: [dA[3].id, dB[3].id],
        p_reason: "Le client final a annulé cette journée.",
        p_acknowledge_late: true,
      });
      const after = (await cycles(job.jobId))[0];
      report(
        "C3 date annulée hors de l'ensemble (J4) après l'ouverture : cycle J5 toujours ouvert, ensemble inchangé",
        !r.error &&
          !c4.error &&
          after.state === "open" &&
          !after.cancelled_at &&
          after.days.length === 1,
        { r, c4: c4.error, after },
      );
    }

    // ── K. Plusieurs désistements, capacité par journée ──────────
    {
      // Deux places. A (h) sélectionné à 50 000 ; l'offre passe à 60 000
      // avant la sélection de B (i) : contrats sources différents.
      const job = await periodJob("Deux désistements", EXAMPLE, 50000, 2);
      const appA = await apply("h", job.jobId);
      const appBsel = await apply("i", job.jobId);
      const r1App = await apply("a", job.jobId);
      const r2App = await apply("b", job.jobId);
      const mA = await select(appA);
      await proofRpc("proof_17d4c_job", {
        p_job: job.jobId,
        p_pay: 60000,
        p_positions: null,
      });
      const mB = await select(appBsel);
      const F = future(10, 34, 58);
      const offsets = [...PAST_DONE, ...F];
      const done = [true, true, false, false, false];
      await placeCancel("i", mB, offsets, done, null);
      const rA = await placeCancel("h", mA, offsets, done, [3, 4, 5]);
      const rB = await placeCancel("i", mB, offsets, done, [4, 5]);
      const [cA] = rA.cycles;
      const [cB] = rB.cycles;
      report(
        "K1 deux désistements : deux cycles distincts, contrats sources et montants propres (26 470 sur 50 000 ; floor(60 000 × 660 ÷ 2 040) = 19 411 sur 60 000)",
        !rA.error &&
          !rB.error &&
          cA.id !== cB.id &&
          cA.source_contract !== cB.source_contract &&
          cA.source_pay === 50000 &&
          cA.contract_pay === 26470 &&
          cB.source_pay === 60000 &&
          cB.contract_pay === 19411 &&
          cB.days.length === 2,
        { rA, rB },
      );
      // R1 confirme le cycle de A, R2 celui de B ; capacité réduite à 1
      // place par journée (offre modifiée) : J4 et J5 ne peuvent recevoir
      // qu'un remplaçant.
      await confirm("a", cA.id);
      await confirm("b", cB.id);
      const rowR1 = (await cycleApp(cA.id, "a"))!;
      const rowR2 = (await cycleApp(cB.id, "b"))!;
      await proofRpc("proof_17d4c_job", {
        p_job: job.jobId,
        p_pay: null,
        p_positions: 1,
      });
      // R. Les deux sélections en même temps (transactions tenues).
      const [s1, s2] = await Promise.all([
        proofRpc<AtRes>("proof_17d4c_select_hold", {
          p_actor: idCo,
          p_application: rowR1.id,
          p_sleep: 0.6,
        }),
        proofRpc<AtRes>("proof_17d4c_select_hold", {
          p_actor: idCo,
          p_application: rowR2.id,
          p_sleep: 0.6,
        }),
      ]);
      const occ = await proofRpc<Record<string, number>>(
        "proof_17d4c_occupancy",
        { p_job: job.jobId },
      );
      const errors = [s1.error, s2.error].filter(Boolean);
      report(
        "R1 deux cycles concurrents pour la seule place restante de J4–J5 : une sélection, l'autre refusée (no_positions) ; aucune journée au-delà de la capacité",
        errors.length === 1 &&
          errors[0] === "no_positions" &&
          Object.values(occ).every((n) => n <= 1),
        { s1, s2, occ },
      );
      // Les deux candidatures d'origine restent en attente.
      report(
        "K2 anciennes candidatures des remplaçants inchangées (en attente)",
        (await appRow(r1App)).status === "pending" &&
          (await appRow(r2App)).status === "pending",
      );
    }
    {
      // R2 : deux sélections simultanées dans le même cycle.
      const job = await periodJob("Même place");
      const F = future(10, 34, 58);
      await apply("c", job.jobId);
      await apply("e", job.jobId);
      const mA = await select(await apply("j", job.jobId));
      const r = await placeCancel(
        "j",
        mA,
        [...PAST_DONE, ...F],
        [true, true, false, false, false],
        [3, 4, 5],
      );
      const c = r.cycles[0];
      await confirm("c", c.id);
      await confirm("e", c.id);
      const rowC = (await cycleApp(c.id, "c"))!;
      const rowE = (await cycleApp(c.id, "e"))!;
      const [s1, s2] = await Promise.all([
        proofRpc<AtRes>("proof_17d4c_select_hold", {
          p_actor: idCo,
          p_application: rowC.id,
          p_sleep: 0.6,
        }),
        proofRpc<AtRes>("proof_17d4c_select_hold", {
          p_actor: idCo,
          p_application: rowE.id,
          p_sleep: 0.6,
        }),
      ]);
      const after = (await cycles(job.jobId))[0];
      report(
        "R2 deux sélections simultanées dans le même cycle : une seule réussit, place pourvue une fois",
        [s1.error, s2.error].filter(Boolean).length === 1 &&
          after.filled === 1 &&
          after.remaining === 0,
        { s1, s2, after },
      );
    }
    {
      // R3 : même demande de désistement envoyée trois fois en même temps.
      const job = await periodJob("Relance simultanée");
      await apply("g", job.jobId);
      const mA = await select(await apply("f", job.jobId));
      const F = future(10, 34, 58);
      const offsets = [...PAST_DONE, ...F];
      const done = [true, true, false, false, false];
      await placeCancel("f", mA, offsets, done, null);
      const days = await missionDays(mA);
      const req = randomUUID();
      const send = () =>
        sess.f.client.rpc("request_candidate_cancellation", {
          p_request_id: req,
          p_day_ids: days.slice(2).map((d) => d.id),
          p_reason_code: "other",
          p_reason_text: "",
          p_evidence_choice: "provided",
        });
      const results = await Promise.all([send(), send(), send()]);
      const again = await send();
      const cs = await cycles(job.jobId);
      const noticesG = await notifs(uid.g, job.jobId);
      report(
        "R3 même identifiant de demande trois fois en même temps, puis relancé : un seul cycle, un seul avis, résultat d'origine",
        results.every((x) => !x.error) &&
          !again.error &&
          (again.data as { already_recorded: boolean }[])[0]
            .already_recorded === true &&
          cs.length === 1 &&
          noticesG.length === 1,
        {
          errors: results.map((x) => x.error?.message),
          cycles: cs.length,
          notices: noticesG.length,
        },
      );
    }

    // ── S. Remplaçant sortant avant son début (arbitrage 2, `[UV]` 2026-11-27) ──
    // Premier cycle : A abandonne J3–J5 (26 470 XAF), B le remplace ; puis B
    // se désiste avant le début de son propre contrat.
    const openFirst = async (
      title: string,
      a: K,
      b: K,
      extra: K[],
      confirmFirst: K[] = [],
    ) => {
      const job = await periodJob(title);
      const appA = await apply(a, job.jobId);
      await apply(b, job.jobId);
      for (const k of extra) await apply(k, job.jobId);
      const mA = await select(appA);
      const F = future(10, 34, 58);
      const r = await placeCancel(
        a,
        mA,
        [...PAST_DONE, ...F],
        [true, true, false, false, false],
        [3, 4, 5],
      );
      const c1 = r.cycles[0];
      await confirm(b, c1.id);
      for (const k of confirmFirst) await confirm(k, c1.id);
      const rowB = (await cycleApp(c1.id, b))!;
      const mB = await select(rowB.id);
      return { job, appA, mA, F, c1, rowB, mB };
    };
    const J3_J5: [string, string, number][] = [
      ["08:00", "15:00", 420],
      ["08:00", "13:00", 300],
      ["08:00", "14:00", 360],
    ];
    {
      const s = await openFirst(
        "Remplaçant sortant, ensemble identique",
        "a",
        "b",
        ["c", "d"],
        ["c"],
      );
      // C a aussi confirmé le premier cycle, sans être sélectionné.
      const rowC1 = (await cycleApp(s.c1.id, "c"))!;
      const contractA0 = await contractOf(s.appA);
      const contractB0 = await contractOf(s.rowB.id);
      const cdB = contractB0.contract_data as unknown as ContractData;
      const filled0 = (await jobRow(s.job.jobId)).positions_filled;
      const req = randomUUID();
      const r = await placeCancel(
        "b",
        s.mB,
        s.F,
        [false, false, false],
        [1, 2, 3],
        req,
      );
      const [c2] = r.cycles;
      report(
        "S1 remplaçant sortant avant son début, toutes ses journées reprises : nouveau cycle, contrat source = contrat de B (26 470 XAF sur 1 080 min), montant conservé (26 470), horaires de son contrat, filiation vers le premier cycle",
        !r.error &&
          r.cycles.length === 1 &&
          c2.kind === "remaining_days" &&
          c2.parent === s.c1.id &&
          c2.opened?.parent_cycle_id === s.c1.id &&
          c2.opened?.successor_before_start === true &&
          c2.source_contract === contractB0.id &&
          c2.source_pay === 26470 &&
          c2.minutes_total === 1080 &&
          c2.minutes_replaced === 1080 &&
          Number(c2.pay_exact) === 26470 &&
          c2.contract_pay === 26470 &&
          sameDays(c2.days, J3_J5) &&
          c2.days.map((d) => d.date).join(",") ===
            cdB.days.map((d) => d.date).join(",") &&
          c2.state === "open" &&
          c2.remaining === 1,
        r,
      );
      const all = await cycles(s.job.jobId);
      const c1After = all.find((x) => x.id === s.c1.id)!;
      const selOld = await signAndSelectRpc(CO.client, rowC1.id);
      const contractA1 = await contractOf(s.appA);
      const contractB1 = await contractOf(s.rowB.id);
      report(
        "S2 aucun cycle prolongé ni rouvert : premier cycle toujours pourvu (0 place), sélection d'un ancien confirmé refusée ; contrats de A et de B inchangés ; B retiré ; places de l'offre inchangées",
        all.length === 2 &&
          c1After.filled === 1 &&
          c1After.remaining === 0 &&
          c1After.closes_at === s.c1.closes_at &&
          !!selOld.error &&
          (await appRow(rowC1.id)).status === "pending" &&
          contractA1.terms_hash === contractA0.terms_hash &&
          contractB1.terms_hash === contractB0.terms_hash &&
          (await appRow(s.rowB.id)).status === "withdrawn" &&
          (await jobRow(s.job.jobId)).positions_filled === filled0,
        { c1After, selOld: selOld.error?.message },
      );
      // Relance : même demande, deux fois en même temps.
      const daysB = await missionDays(s.mB);
      const resend = () =>
        sess.b.client.rpc("request_candidate_cancellation", {
          p_request_id: req,
          p_day_ids: daysB.map((d) => d.id),
          p_reason_code: "other",
          p_reason_text: "",
          p_evidence_choice: "provided",
        });
      const again = await Promise.all([resend(), resend()]);
      const all2 = await cycles(s.job.jobId);
      report(
        "S3 relance du désistement de B (même demande, deux envois simultanés) : résultat d'origine, toujours un seul nouveau cycle",
        again.every(
          (x) =>
            !x.error &&
            (x.data as { already_recorded: boolean }[])[0].already_recorded,
        ) && all2.length === 2,
        { errors: again.map((x) => x.error?.message), cycles: all2.length },
      );
      // ANN-20 dans la filiation : A (source du premier cycle) et B exclus ;
      // C et D, qui n'ont rien abandonné, admis.
      const [bA, bB, bC, bD] = await Promise.all([
        blocker("a", c2.id),
        blocker("b", c2.id),
        blocker("c", c2.id),
        blocker("d", c2.id),
      ]);
      const tryA = await confirm("a", c2.id);
      report(
        "S4 exclusion conservée dans la filiation : A (premier désisté) et B (remplaçant sortant) exclus des journées abandonnées (replacement_own_withdrawal, confirmation 403) ; C et D admis",
        bA === "replacement_own_withdrawal" &&
          bB === "replacement_own_withdrawal" &&
          bC === null &&
          bD === null &&
          tryA.status === 403,
        { bA, bB, bC, bD, tryA },
      );
      // Concurrence : C et D confirmés, sélectionnés en même temps.
      await confirm("c", c2.id);
      await confirm("d", c2.id);
      const rowC2 = (await cycleApp(c2.id, "c"))!;
      const rowD2 = (await cycleApp(c2.id, "d"))!;
      const [x1, x2] = await Promise.all([
        proofRpc<AtRes>("proof_17d4c_select_hold", {
          p_actor: idCo,
          p_application: rowC2.id,
          p_sleep: 0.6,
        }),
        proofRpc<AtRes>("proof_17d4c_select_hold", {
          p_actor: idCo,
          p_application: rowD2.id,
          p_sleep: 0.6,
        }),
      ]);
      const occ = await proofRpc<Record<string, number>>(
        "proof_17d4c_occupancy",
        { p_job: s.job.jobId },
      );
      const c2After = (await cycles(s.job.jobId)).find((x) => x.id === c2.id)!;
      const winner = !x1.error ? rowC2 : rowD2;
      const cdW = (await contractOf(winner.id))
        .contract_data as unknown as ContractData;
      report(
        "S5 sélections simultanées dans le nouveau cycle : une seule réussit (26 470 XAF, trois journées) ; une occupation par journée figée ; places de l'offre inchangées",
        [x1.error, x2.error].filter(Boolean).length === 1 &&
          c2After.filled === 1 &&
          c2After.remaining === 0 &&
          c2.days.every((d) => occ[d.date] === 1) &&
          cdW.mission_pay_per_candidate === 26470 &&
          cdW.days.length === 3 &&
          (await jobRow(s.job.jobId)).positions_filled === filled0,
        { x1, x2, occ, c2After },
      );
    }
    {
      // Sous-ensemble : B se désiste de J3 et J4 avant son début (garde J5).
      const s = await openFirst(
        "Remplaçant sortant, sous-ensemble",
        "e",
        "f",
        [],
      );
      const contractF = await contractOf(s.rowB.id);
      const r = await placeCancel(
        "f",
        s.mB,
        s.F,
        [false, false, false],
        [1, 2],
      );
      const [c2] = r.cycles;
      report(
        "S6 sous-ensemble repris (J3, J4) : floor(26 470 × 720 ÷ 1 080) = 17 646 XAF sur le contrat de B (le contrat initial aurait donné floor(50 000 × 720 ÷ 2 040) = 17 647) ; un seul arrondi tracé ; B garde J5",
        !r.error &&
          r.cycles.length === 1 &&
          c2.parent === s.c1.id &&
          c2.source_contract === contractF.id &&
          c2.source_pay === 26470 &&
          c2.minutes_total === 1080 &&
          c2.minutes_replaced === 720 &&
          Number(c2.pay_exact) === 17646.666667 &&
          c2.contract_pay === 17646 &&
          Math.floor((50000 * 720) / 2040) === 17647 &&
          c2.rounding === "floor_total_once" &&
          sameDays(c2.days, J3_J5.slice(0, 2)) &&
          (await appRow(s.rowB.id)).status === "selected",
        r,
      );
    }
    {
      // Seuil : J3 de B à 3 h (exclue), J4 et J5 reprises.
      const s = await openFirst("Remplaçant sortant, seuil", "g", "h", []);
      const r = await placeCancel(
        "h",
        s.mB,
        [H(3), s.F[1], s.F[2]],
        [false, false, false],
        [1, 2, 3],
      );
      const [c2] = r.cycles;
      const lead = c2
        ? (Date.parse(c2.starts_at) - Date.parse(c2.closes_at)) / 3_600_000
        : null;
      report(
        "S7 seuils d'ANN-14 pour le remplaçant sortant : J3 à 3 h exclue (too_close) sans bloquer J4–J5 ; floor(26 470 × 660 ÷ 1 080) = 16 176 XAF ; début et H−2 depuis J4",
        !r.error &&
          r.cycles.length === 1 &&
          c2.parent === s.c1.id &&
          c2.contract_pay === 16176 &&
          c2.minutes_replaced === 660 &&
          sameDays(c2.days, J3_J5.slice(1)) &&
          c2.opened?.excluded.length === 1 &&
          c2.opened?.excluded[0].reason === "too_close" &&
          c2.starts_at === c2.days[0].starts_at &&
          lead === 2,
        r,
      );
    }

    // ── Z. Montant nul après arrondi (arbitrage 1) ────────────────
    {
      const job = await periodJob(
        "Montant nul",
        [
          ["08:00", "16:00"],
          ["08:00", "16:00"],
        ],
        50000,
      );
      // Offre ramenée à 1 XAF avant la sélection : contrat de 1 XAF.
      await proofRpc("proof_17d4c_job", {
        p_job: job.jobId,
        p_pay: 1,
        p_positions: null,
      });
      await apply("i", job.jobId);
      const appA = await apply("j", job.jobId);
      const mA = await select(appA);
      const payA = (
        (await contractOf(appA)).contract_data as unknown as ContractData
      ).mission_pay_per_candidate;
      const req = randomUUID();
      const r = await placeCancel(
        "j",
        mA,
        [PAST_DONE[1], ...future(10)],
        [true, false],
        [2],
        req,
      );
      const refs = await refusals(job.jobId);
      const notes = await notesOfKind(
        idCo,
        job.jobId,
        "replacement_not_opened",
      );
      const body = String(notes[0]?.body ?? "");
      const cancelled = (
        await serviceClient
          .from("candidate_cancellations")
          .select("id")
          .eq("job_id", job.jobId)
      ).data;
      report(
        "Z1 montant nul : contrat de 1 XAF, J2 abandonnée → floor(1 × 480 ÷ 960) = 0 ; désistement enregistré, aucun cycle ni contrat à 0, raison et calcul tracés (0,5 exact), entreprise informée une fois ; aucune alerte aux candidats",
        payA === 1 &&
          !r.error &&
          (cancelled ?? []).length === 1 &&
          r.cycles.length === 0 &&
          (await cycles(job.jobId)).length === 0 &&
          refs.length === 1 &&
          refs[0].reason === "zero_amount" &&
          refs[0].mission === mA &&
          refs[0].parent === null &&
          refs[0].detail.contract_pay === 0 &&
          Number(refs[0].detail.pay_exact) === 0.5 &&
          refs[0].detail.minutes_replaced === 480 &&
          refs[0].detail.minutes_total === 960 &&
          refs[0].detail.rounding === "floor_total_once" &&
          notes.length === 1 &&
          /nul après arrondi au franc inférieur/.test(body) &&
          /Le désistement reste enregistré/.test(body) &&
          (await notifs(uid.i, job.jobId)).length === 0 &&
          (await appRow(appA)).status === "selected",
        { r, refs, notes },
      );
      const day2 = (await missionDays(mA))[1];
      const again = await sess.j.client.rpc("request_candidate_cancellation", {
        p_request_id: req,
        p_day_ids: [day2.id],
        p_reason_code: "other",
        p_reason_text: "",
        p_evidence_choice: "provided",
      });
      report(
        "Z2 relance du désistement à montant nul : résultat d'origine, une seule trace, un seul avis à l'entreprise",
        !again.error &&
          (again.data as { already_recorded: boolean }[])[0]
            .already_recorded === true &&
          (await refusals(job.jobId)).length === 1 &&
          (await notesOfKind(idCo, job.jobId, "replacement_not_opened"))
            .length === 1,
        again.error,
      );
    }
    {
      // Remplaçant sortant à montant nul : contrat source de 1 XAF.
      const job = await periodJob(
        "Montant nul, remplaçant",
        [
          ["08:00", "16:00"],
          ["08:00", "16:00"],
          ["08:00", "16:00"],
        ],
        50000,
      );
      await proofRpc("proof_17d4c_job", {
        p_job: job.jobId,
        p_pay: 2,
        p_positions: null,
      });
      const appA = await apply("c", job.jobId);
      await apply("d", job.jobId);
      const mA = await select(appA);
      const F = future(10, 34);
      const r1 = await placeCancel(
        "c",
        mA,
        [PAST_DONE[1], ...F],
        [true, false, false],
        [2, 3],
      );
      const c1 = r1.cycles[0];
      await confirm("d", c1.id);
      const rowD = (await cycleApp(c1.id, "d"))!;
      const mD = await select(rowD.id);
      const contractD = await contractOf(rowD.id);
      const r2 = await placeCancel("d", mD, F, [false, false], [2]);
      const refs = await refusals(job.jobId);
      report(
        "Z3 remplaçant sortant à montant nul : premier cycle floor(2 × 960 ÷ 1 440) = 1 XAF ; D abandonne J3 → floor(1 × 480 ÷ 960) = 0 : aucun cycle, trace avec filiation et contrat source de D, entreprise informée ; D garde J2",
        c1?.contract_pay === 1 &&
          !r2.error &&
          r2.cycles.length === 0 &&
          (await cycles(job.jobId)).length === 1 &&
          refs.length === 1 &&
          refs[0].parent === c1.id &&
          refs[0].source_contract === contractD.id &&
          refs[0].detail.source_pay === 1 &&
          refs[0].detail.contract_pay === 0 &&
          (await notesOfKind(idCo, job.jobId, "replacement_not_opened"))
            .length === 1 &&
          (await appRow(rowD.id)).status === "selected",
        { c1, r2, refs },
      );
    }

    // ── AV. Avis « Remplacement non ouvert » et ANN-22 (option A ;
    // validation utilisateur du 2026-11-29) ──
    // Entreprise au dossier invalide, puis au compte suspendu : l'avis
    // d'information part immédiatement, une seule fois (relances et
    // rétablissement compris) ; un vrai cycle ouvert au même moment garde
    // ses alertes retenues (ANN-22), envoyées une fois au rétablissement.
    const sweep = async () => {
      const { error } = await serviceClient.rpc("replacement_email_sweep");
      if (error) throw new Error(`sweep: ${error.message}`);
    };
    const states = [
      {
        tag: "AV1",
        label: "dossier de l'entreprise invalide",
        down: async () => {
          await serviceClient
            .from("company_profiles")
            .update({ verification_status: "pending" })
            .eq("id", co);
        },
        up: async () => {
          await approveCompanyDossier(serviceClient, co);
        },
        zeroK: "b" as K,
        realK: "c" as K,
        waitK: "d" as K,
      },
      {
        tag: "AV3",
        label: "compte de l'entreprise suspendu",
        down: async () => {
          await serviceClient
            .from("users")
            .update({ is_active: false })
            .eq("id", idCo);
        },
        up: async () => {
          await serviceClient
            .from("users")
            .update({ is_active: true })
            .eq("id", idCo);
        },
        zeroK: "e" as K,
        realK: "f" as K,
        waitK: "g" as K,
      },
    ];
    for (const st of states) {
      // Préparation, entreprise autorisée : contrat de 1 XAF (montant nul
      // au désistement) et vrai engagement sur une période commencée.
      const zJob = await periodJob(
        `Montant nul, ${st.label}`,
        [
          ["08:00", "16:00"],
          ["08:00", "16:00"],
        ],
        50000,
      );
      await proofRpc("proof_17d4c_job", {
        p_job: zJob.jobId,
        p_pay: 1,
        p_positions: null,
      });
      const mZ = await select(await apply(st.zeroK, zJob.jobId));
      const zOffsets = [PAST_DONE[1], ...future(10)];
      const rJob = await periodJob(`Vrai cycle, ${st.label}`);
      // Tous candidats avant la sélection (une seule place).
      const appR = await apply(st.realK, rJob.jobId);
      await apply(st.waitK, rJob.jobId);
      const mR = await select(appR);
      const rOffsets = [...PAST_DONE, ...future(10, 34, 58)];
      const reqZ = randomUUID();
      const resendZ = async () => {
        const day2 = (await missionDays(mZ))[1];
        const r = await sess[st.zeroK].client.rpc(
          "request_candidate_cancellation",
          {
            p_request_id: reqZ,
            p_day_ids: [day2.id],
            p_reason_code: "other",
            p_reason_text: "",
            p_evidence_choice: "provided",
          },
        );
        return (
          !r.error &&
          (r.data as { already_recorded: boolean }[])[0].already_recorded
        );
      };
      let during: Record<string, unknown> = {};
      await st.down();
      try {
        const z = await placeCancel(
          st.zeroK,
          mZ,
          zOffsets,
          [true, false],
          [2],
          reqZ,
        );
        const r = await placeCancel(
          st.realK,
          mR,
          rOffsets,
          [true, true, false, false, false],
          [3, 4, 5],
        );
        const relaunched = await resendZ();
        during = {
          zeroError: z.error,
          zeroCycles: (await cycles(zJob.jobId)).length,
          refusals: (await refusals(zJob.jobId)).length,
          zeroNotices: (
            await notesOfKind(idCo, zJob.jobId, "replacement_not_opened")
          ).length,
          relaunched,
          realCycle: r.cycles[0]?.kind ?? null,
          realEvents: r.cycles[0]?.events ?? [],
          realCompany: (await notifs(idCo, rJob.jobId)).length,
          realCandidate: (await notifs(uid[st.waitK], rJob.jobId)).length,
        };
      } finally {
        await st.up();
      }
      report(
        `${st.tag} ${st.label} : avis « Remplacement non ouvert » envoyé immédiatement, une seule fois (relance comprise), aucun cycle ; un vrai cycle ouvert au même moment garde ses alertes retenues (alerts_withheld, aucun avis à l'entreprise ni au candidat)`,
        during.zeroError === null &&
          during.zeroCycles === 0 &&
          during.refusals === 1 &&
          during.zeroNotices === 1 &&
          during.relaunched === true &&
          during.realCycle === "remaining_days" &&
          (during.realEvents as string[]).includes("alerts_withheld") &&
          during.realCompany === 0 &&
          during.realCandidate === 0,
        during,
      );
      // Rétablissement : deux balayages, puis nouvelle relance.
      await sweep();
      await sweep();
      const relaunchedAfter = await resendZ();
      const after = {
        relaunchedAfter,
        refusals: (await refusals(zJob.jobId)).length,
        zeroNotices: (
          await notesOfKind(idCo, zJob.jobId, "replacement_not_opened")
        ).length,
        zeroCycles: (await cycles(zJob.jobId)).length,
        realCompany: (await notifs(idCo, rJob.jobId)).length,
        realCandidate: (await notifs(uid[st.waitK], rJob.jobId)).length,
      };
      report(
        `${st.tag.replace(/\d/, (n) => String(Number(n) + 1))} rétablissement (${st.label}) : aucun nouvel avis « Remplacement non ouvert » (toujours un seul, une seule trace, relance sans effet, aucun cycle) ; alertes du vrai cycle envoyées une fois (ANN-22 inchangé)`,
        after.relaunchedAfter === true &&
          after.refusals === 1 &&
          after.zeroNotices === 1 &&
          after.zeroCycles === 0 &&
          after.realCompany === 1 &&
          after.realCandidate === 1,
        after,
      );
    }

    // ── W. Portée de l'exclusion (arbitrage 3) ───────────────────
    {
      // Deux places : D se désiste de toute la période avant son début
      // (voie 17d-4a), puis A, sur une période commencée, abandonne J3–J5.
      const job = await periodJob("Exclusion limitée", EXAMPLE, 50000, 2);
      const appA = await apply("e", job.jobId);
      const appD = await apply("f", job.jobId);
      const mA = await select(appA);
      const mD = await select(appD);
      const rD = await placeCancel(
        "f",
        mD,
        future(10, 34, 58, 82, 106),
        [false, false, false, false, false],
        [1, 2, 3, 4, 5],
      );
      const rA = await placeCancel(
        "e",
        mA,
        [...PAST_DONE, ...future(10, 34, 58)],
        [true, true, false, false, false],
        [3, 4, 5],
      );
      const cA = rA.cycles[0];
      const [bD, bA] = await Promise.all([
        blocker("f", cA.id),
        blocker("e", cA.id),
      ]);
      const back = await confirm("f", cA.id);
      report(
        "W3 aucune exclusion générale de l'offre : D (désisté de toute la période d'un autre engagement) n'est pas exclu du cycle qui remplace A et peut revenir volontairement ; A exclu",
        !rD.error &&
          (await appRow(appD)).status === "withdrawn" &&
          cA?.kind === "remaining_days" &&
          bD === null &&
          bA === "replacement_own_withdrawal" &&
          back.status === 200,
        { bD, bA, back, rD: rD.error },
      );
    }
    {
      // Filiation depuis un cycle 17d-4a : D se désiste de toute la période
      // avant son début ; E le remplace ; la période commence ; E abandonne
      // J3–J5. D reste exclu de ces journées, H est admis.
      const job = await periodJob("Filiation depuis 17d-4a");
      const appD = await apply("g", job.jobId);
      await apply("h", job.jobId);
      await apply("i", job.jobId);
      const mD = await select(appD);
      await placeCancel(
        "g",
        mD,
        future(10, 34, 58, 82, 106),
        [false, false, false, false, false],
        [1, 2, 3, 4, 5],
      );
      const P = (await cycles(job.jobId)).find((c) => c.kind === "scope")!;
      await confirm("h", P.id);
      const rowE = (await cycleApp(P.id, "h"))!;
      const mE = await select(rowE.id);
      const contractE = await contractOf(rowE.id);
      const rE = await placeCancel(
        "h",
        mE,
        [...PAST_DONE, ...future(10, 34, 58)],
        [true, true, false, false, false],
        [3, 4, 5],
      );
      const cE = rE.cycles[0];
      const [bD, bE, bI] = await Promise.all([
        blocker("g", cE.id),
        blocker("h", cE.id),
        blocker("i", cE.id),
      ]);
      report(
        "W4 filiation depuis un cycle 17d-4a : nouveau cycle sur le contrat de E (50 000 → 26 470 XAF), parent = cycle 17d-4a ; D (désisté de toute la période) reste exclu de ces journées, E exclu, I admis",
        !!P &&
          !rE.error &&
          cE.kind === "remaining_days" &&
          cE.parent === P.id &&
          cE.source_contract === contractE.id &&
          cE.source_pay === 50000 &&
          cE.contract_pay === 26470 &&
          bD === "replacement_own_withdrawal" &&
          bE === "replacement_own_withdrawal" &&
          bI === null,
        { P, cE, bD, bE, bI },
      );
    }

    // ── X3. Droits sur les traces et la filiation ────────────────
    {
      const { data: anonRef, error: anonRefErr } = await anonClient
        .from("replacement_open_refusals")
        .select("reason");
      const { data: authRef, error: authRefErr } = await sess.a.client
        .from("replacement_open_refusals")
        .select("reason");
      const { error: svcIns } = await serviceClient
        .from("replacement_open_refusals")
        .insert({
          cancellation_id: randomUUID(),
          mission_id: randomUUID(),
          job_id: mainJob,
          company_id: co,
          reason: "zero_amount",
          detail: {},
        });
      const anyCycle = (await cycles(mainJob))[0];
      const { error: svcParent } = await serviceClient
        .from("replacement_cycles")
        .update({ parent_cycle_id: anyCycle.id })
        .eq("id", anyCycle.id);
      report(
        "X3 traces de non-ouverture et filiation : lecture fermée aux visiteurs et aux sessions, écriture refusée à la clé service",
        (!!anonRefErr || (anonRef ?? []).length === 0) &&
          (!!authRefErr || (authRef ?? []).length === 0) &&
          !!svcIns &&
          !!svcParent,
        { anonRefErr, authRefErr, svcIns, svcParent },
      );
    }

    // ── H. Hors périmètre ────────────────────────────────────────
    {
      // H1 : période non commencée, le candidat garde J1–J3 → aucun cycle.
      const job = await periodJob("Non commencée, partielle");
      await apply("j", job.jobId);
      const mA = await select(await apply("i", job.jobId));
      const r = await placeCancel(
        "i",
        mA,
        future(10, 34, 58, 82, 106),
        [false, false, false, false, false],
        [4, 5],
      );
      report(
        "H1 désistement partiel d'une période non commencée : enregistré, aucun cycle (hors périmètre)",
        !r.error &&
          r.cycles.length === 0 &&
          (await cycles(job.jobId)).length === 0,
        r,
      );
    }
    {
      // H2 : annulation par l'entreprise des journées restantes d'une
      // période commencée → aucun cycle.
      const job = await periodJob("Annulation entreprise");
      const F = future(10, 34, 58);
      await apply("i", job.jobId);
      const mA = await select(await apply("j", job.jobId));
      await placeCancel(
        "j",
        mA,
        [...PAST_DONE, ...F],
        [true, true, false, false, false],
        null,
      );
      const days = await missionDays(mA);
      const cc = await CO.client.rpc("request_company_cancellation", {
        p_request_id: randomUUID(),
        p_job_id: job.jobId,
        p_day_ids: days.slice(2).map((d) => d.id),
        p_reason: "Le client final a annulé la fin du salon.",
        p_acknowledge_late: true,
      });
      report(
        "H2 annulation par l'entreprise des journées restantes : aucun cycle (seul le désistement déclenche)",
        !cc.error && (await cycles(job.jobId)).length === 0,
        cc.error,
      );
    }

    {
      // H3 : remplaçant d'un cycle 17d-4a (période non commencée) qui se
      // désiste partiellement avant le début → aucun cycle (la voie du
      // remplaçant sortant vaut pour un cycle « journées restantes » seul).
      const job = await periodJob("Remplaçant 17d-4a, partiel");
      const appD = await apply("j", job.jobId);
      await apply("a", job.jobId);
      const mD = await select(appD);
      const FD = future(10, 34, 58, 82, 106);
      await placeCancel(
        "j",
        mD,
        FD,
        [false, false, false, false, false],
        [1, 2, 3, 4, 5],
      );
      const P = (await cycles(job.jobId)).find((c) => c.kind === "scope")!;
      await confirm("a", P.id);
      const rowR = (await cycleApp(P.id, "a"))!;
      const mR = await select(rowR.id);
      const r = await placeCancel(
        "a",
        mR,
        FD,
        [false, false, false, false, false],
        [4, 5],
      );
      report(
        "H3 remplaçant d'un cycle 17d-4a, désistement partiel avant le début de la période : enregistré, aucun nouveau cycle (hors périmètre d'ANN-19)",
        !!P &&
          !r.error &&
          r.cycles.length === 0 &&
          (await cycles(job.jobId)).length === 1 &&
          (await refusals(job.jobId)).length === 0,
        r,
      );
    }

    // M12 : recalcul tardif sans effet sur le cycle principal (ensemble figé).
    if (mainCycle) {
      const now = (await cycles(mainJob))[0];
      report(
        "M12 ensemble figé : journées, montant et fenêtre du cycle inchangés après sélection, offre modifiée et nouveaux désistements",
        JSON.stringify(now.days) === JSON.stringify(mainCycle.days) &&
          now.contract_pay === mainCycle.contract_pay &&
          now.closes_at === mainCycle.closes_at &&
          (await appRow(mainAppA)).status === "selected" &&
          !!mainMissionA,
        { now, mainCycle },
      );
    }
  } finally {
    for (const sql of DROP_ALL) {
      try {
        execSql(sql);
      } catch {
        // nettoyage au mieux
      }
    }
    await cleanAccounts(ids);
  }

  console.log(`\n${passCount} réussis, ${failCount} échoués`);
  if (failCount > 0) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
