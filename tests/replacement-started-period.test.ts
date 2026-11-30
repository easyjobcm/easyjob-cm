import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { replacementDays } from "@/lib/validations/replacement";
import { parseContractTerms } from "@/lib/contracts/terms";
import { fr } from "@/lib/i18n/fr";
import { en } from "@/lib/i18n/en";
import { plural } from "@/lib/i18n/plural";
import { renderReplacementAlert } from "@/lib/email/replacement-alert";

/**
 * Lot 17d-4c — ANN-19 (`[UV]` 2026-11-25 ; modalités `[UV]` 2026-11-27) :
 * remplacement sur une période déjà commencée. Les règles sont appliquées
 * et revérifiées en base (preuve `replacement-started-period`) ; ce test
 * garde les textes, la lecture des journées figées et les marqueurs de la
 * migration qui portent la décision.
 */
const migration = readFileSync(
  path.join(
    process.cwd(),
    "supabase/migrations/20261130120000_replacement_started_period.sql",
  ),
  "utf8",
);

/** Même formule que la contrainte `replacement_cycles_kind_chk`. */
const replacementPay = (pay: number, replaced: number, total: number) =>
  Math.floor((pay * replaced) / total);

describe("ANN-19 — montant du contrat du remplaçant", () => {
  it("exemple validé : 50 000 XAF, 8 h + 8 h + 7 h + 5 h + 6 h", () => {
    const total = [480, 480, 420, 300, 360].reduce((a, b) => a + b, 0);
    expect(total).toBe(2040);
    // J3–J5 remplacées.
    expect(replacementPay(50000, 420 + 300 + 360, total)).toBe(26470);
    // Désistement à 3 h de J3 : J3 exclue, J4–J5 admissibles.
    expect(replacementPay(50000, 300 + 360, total)).toBe(16176);
  });

  it("un seul arrondi, sur le total, au franc inférieur (jamais par journée)", () => {
    // Arrondir chaque journée puis additionner donnerait 26 469.
    const perDay = [420, 300, 360]
      .map((m) => Math.floor((50000 * m) / 2040))
      .reduce((a, b) => a + b, 0);
    expect(perDay).toBe(26469);
    expect(replacementPay(50000, 1080, 2040)).toBe(26470);
    expect(migration).toMatch(
      /contract_pay = floor\(source_pay::numeric \* minutes_replaced \/ minutes_total\)/,
    );
    expect(migration).toMatch(/pay_rounding = 'floor_total_once'/);
  });

  it("la migration lit le contrat source, fige les journées et trace le calcul", () => {
    expect(migration).toMatch(/contract_data -> 'days'/);
    expect(migration).toMatch(
      /create table if not exists public\.replacement_cycle_days/,
    );
    expect(migration).toMatch(/interval '4 hours'/);
    expect(migration).toMatch(/v_first - interval '2 hours'/);
    // Aucun double comptage de la place du premier candidat.
    expect(migration).toMatch(
      /c\.kind = 'remaining_days'\) then\s+return null;/,
    );
  });
});

describe("ANN-19 — journées figées lues par les écrans", () => {
  it("accepte la liste renvoyée par la base", () => {
    const days = replacementDays([
      {
        date: "2026-12-10",
        start_time: "08:00:00",
        end_time: "15:00:00",
        starts_at: "2026-12-10T07:00:00+00:00",
        ends_at: "2026-12-10T14:00:00+00:00",
        planned_minutes: 420,
      },
    ]);
    expect(days).toHaveLength(1);
    expect(days[0].start_time).toBe("08:00:00");
  });

  it("une valeur illisible donne une liste vide (jamais une journée inventée)", () => {
    for (const value of [null, undefined, {}, [{ date: 1 }], "x"]) {
      expect(replacementDays(value)).toEqual([]);
    }
  });

  it("le contrat d'un remplaçant garde son montant entier et sa marque", () => {
    const parsed = parseContractTerms(
      {
        mission_pay_per_candidate: 26470,
        currency: "XAF",
        pay_basis: "per_mission",
        days: [{ date: "2026-12-10", start_time: "08:00", end_time: "15:00" }],
        replacement: { kind: "remaining_days", cycle_id: "x" },
      },
      "fr",
    );
    expect(parsed.pay).toBe(26470);
    expect(parsed.terms.replacement?.kind).toBe("remaining_days");
  });
});

describe("ANN-19 — textes FR/EN", () => {
  it("présente journées, montant fixe et arrondi avant le consentement", () => {
    for (const dict of [fr, en]) {
      const c = dict.replacement.candidate;
      expect(c.remainingPay.length).toBeGreaterThan(0);
      expect(c.remainingPayBasis.length).toBeGreaterThan(0);
      expect(c.remainingConsent.length).toBeGreaterThan(0);
      expect(c.remainingDialogBody.length).toBeGreaterThan(0);
      expect(dict.replacement.company.remainingPay.length).toBeGreaterThan(0);
      expect(dict.contract.replacementNotice.length).toBeGreaterThan(0);
    }
    expect(fr.replacement.candidate.remainingPayBasis).toMatch(
      /arrondi au franc inférieur/,
    );
    expect(en.replacement.candidate.remainingPayBasis).toMatch(/rounded down/);
    expect(plural(3, fr.replacement.candidate.remaining, "fr")).toBe(
      "3 journées restantes",
    );
    expect(plural(1, en.replacement.candidate.remaining, "en")).toBe(
      "1 remaining day",
    );
  });

  it("n'annonce ni paiement, ni remboursement, ni frais", () => {
    const texts = [fr, en]
      .flatMap((d) => [
        d.replacement.candidate.remainingPayBasis,
        d.replacement.candidate.remainingConsent,
        d.replacement.candidate.remainingDialogBody,
        d.replacement.company.remainingBasis,
        d.contract.replacementNotice,
        d.contract.replacementCommitment,
        d.replacementEmail.remainingOnly,
      ])
      .join(" ");
    expect(texts).not.toMatch(
      /payé|versé|rembours|frais|paid|refund|fee|payout/i,
    );
  });
});

// [UV] 2026-11-27 — présentation : base de calcul, fiche du contrat, e-mail.
describe("ANN-19 — présentation validée le 2026-11-27", () => {
  it("la base de calcul nomme le contrat réellement lu (contrat source du candidat remplacé)", () => {
    // Le calcul lit le contrat de la candidature qui se désiste.
    expect(migration).toMatch(
      /select c\.\* into v_contract from public\.contracts c where c\.application_id = v_app\.id;/,
    );
    for (const s of [
      fr.replacement.candidate.remainingPayBasis,
      fr.replacement.company.remainingBasis,
      fr.contract.replacementNotice,
    ])
      expect(s).toMatch(/contrat source du candidat remplacé/);
    for (const s of [
      en.replacement.candidate.remainingPayBasis,
      en.replacement.company.remainingBasis,
      en.contract.replacementNotice,
    ])
      expect(s).toMatch(/replaced candidate's source contract/);
  });

  it("la fiche du contrat annonce « Remplacement · N journées » et l'engagement", () => {
    expect(fr.contract.replacementTitle).toBe("Remplacement");
    expect(en.contract.replacementTitle).toBe("Replacement");
    expect(fr.contract.replacementCommitment).toMatch(
      /toutes les journées listées/,
    );
    expect(en.contract.replacementCommitment).toMatch(/all the days listed/);
  });

  const input = {
    job_id: "00000000-0000-4000-8000-000000000001",
    title: "Inventaire",
    city: "Douala",
    closes_at: "2026-12-03T06:00:00Z",
    days: [
      { starts_at: "2026-12-03T08:00:00Z", ends_at: "2026-12-03T15:00:00Z" },
      { starts_at: "2026-12-04T08:00:00Z", ends_at: "2026-12-04T13:00:00Z" },
    ],
  };

  it("l'e-mail précise le périmètre et renvoie à l'offre pour le montant, sans montant", () => {
    for (const locale of ["fr", "en"] as const) {
      const dict = (locale === "fr" ? fr : en).replacementEmail;
      const m = renderReplacementAlert(
        { ...input, locale, kind: "remaining_days" },
        "https://app.test",
      );
      expect(m.text).toContain(dict.remainingOnly);
      expect(m.html).toContain(dict.remainingOnly.replace(/'/g, "&#39;"));
      expect(m.text).not.toMatch(/F CFA|CFA francs|XAF|\d \d{3}/);
      const plain = renderReplacementAlert(
        { ...input, locale, kind: "scope" },
        "https://app.test",
      );
      expect(plain.text).not.toContain(dict.remainingOnly);
      // Rendu figé avant 17d-4c (sans « kind ») : cycle ordinaire.
      expect(
        renderReplacementAlert({ ...input, locale }, "https://app.test").text,
      ).toBe(plain.text);
    }
    expect(fr.replacementEmail.remainingOnly).toBe(
      "Ce remplacement concerne uniquement les journées indiquées. Consultez l'offre pour voir le montant proposé et confirmer votre intérêt.",
    );
  });
});

// Arbitrages du §60.2, `[UV]` 2026-11-27 (règles appliquées en base, preuve
// `replacement-started-period` S1–S7, Z1–Z3, W3–W4, H3) : marqueurs gardés ici.
describe("ANN-19 — arbitrages du 2026-11-27", () => {
  it("arbitrage 1 : montant nul → aucun cycle, raison tracée, entreprise informée, aucun minimum", () => {
    expect(migration).toMatch(
      /create table if not exists public\.replacement_open_refusals/,
    );
    expect(migration).toMatch(/reason in \('zero_amount'\)/);
    expect(migration).toMatch(
      /'Remplacement non ouvert', 'Replacement not opened'/,
    );
    expect(migration).toMatch(/Le désistement reste enregistré\./);
    expect(migration).toMatch(/The withdrawal remains recorded\./);
    // La contrainte du cycle exige toujours au moins 1 XAF : aucun contrat à 0.
    expect(migration).toMatch(/and contract_pay >= 1/);
    // Ex. : 1 XAF, 480 min sur 960 → 0 ; 2 XAF, 960 min sur 1 440 → 1.
    expect(Math.floor((1 * 480) / 960)).toBe(0);
    expect(Math.floor((2 * 960) / 1440)).toBe(1);
  });

  it("arbitrage 2 : contrat du remplaçant sortant comme source, filiation, montant conservé ou prorata", () => {
    expect(migration).toMatch(
      /v_successor := found and v_parent\.kind = 'remaining_days'/,
    );
    expect(migration).toMatch(/add column if not exists parent_cycle_id uuid/);
    // Toutes ses journées reprises : montant conservé.
    expect(Math.floor((26470 * 1080) / 1080)).toBe(26470);
    // Sous-ensemble J3–J4 : 17 646 sur son contrat (17 647 sur le contrat initial).
    expect(Math.floor((26470 * 720) / 1080)).toBe(17646);
    expect(Math.floor((50000 * 720) / 2040)).toBe(17647);
  });

  it("arbitrage 3 : exclusion limitée aux journées abandonnées dans la filiation, sans exclusion générale", () => {
    expect(migration).toMatch(
      /public\.replacement_cycle_lineage\(p_cycle\.id\)/,
    );
    // Le contrôle « toute l'offre » de 17d-4a ne s'applique qu'aux cycles « scope ».
    expect(migration).toMatch(/if \(p_cycle\.kind = 'scope'\s+and exists/);
  });
});
