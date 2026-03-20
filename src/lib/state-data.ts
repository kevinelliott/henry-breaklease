export interface StateLeaseBreakLaw {
  state: string;
  abbrev: string;
  maxPenalty: string;
  mitigationDuty: boolean;
  mitigationDetails: string;
  noticePeriod: string;
  militaryException: boolean;
  dvException: boolean;
  healthException: boolean;
  earlyTermFee: string;
  statute: string;
  statuteUrl?: string;
  notes: string;
}

export const STATE_DATA: Record<string, StateLeaseBreakLaw> = {
  AL: {
    state: "Alabama",
    abbrev: "AL",
    maxPenalty: "Rent until end of lease or re-rental",
    mitigationDuty: true,
    mitigationDetails: "Landlord must make reasonable efforts to re-rent (Ala. Code § 35-9A-105)",
    noticePeriod: "30 days for month-to-month",
    militaryException: true,
    dvException: false,
    healthException: false,
    earlyTermFee: "No statutory cap on early termination fees",
    statute: "Ala. Code § 35-9A-105",
    notes: "Landlord has duty to mitigate damages. If unit re-rents quickly, your liability shrinks."
  },
  AK: {
    state: "Alaska",
    abbrev: "AK",
    maxPenalty: "Rent until end of lease or re-rental",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (AS 34.03.230)",
    noticePeriod: "30 days for month-to-month",
    militaryException: true,
    dvException: true,
    healthException: false,
    earlyTermFee: "No statutory cap",
    statute: "AS 34.03.230",
    notes: "DV victims may terminate with 30 days notice + protective order."
  },
  AZ: {
    state: "Arizona",
    abbrev: "AZ",
    maxPenalty: "Rent until re-rented or lease end (whichever first)",
    mitigationDuty: true,
    mitigationDetails: "Landlord must make reasonable efforts to re-rent (A.R.S. § 33-1370)",
    noticePeriod: "30 days for month-to-month",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "No statutory cap, but must be reasonable",
    statute: "A.R.S. § 33-1370",
    notes: "DV/sexual assault victims can terminate with 30 days written notice + proof. Health/safety issues if unit is uninhabitable."
  },
  CA: {
    state: "California",
    abbrev: "CA",
    maxPenalty: "Rent until re-rented, landlord MUST actively mitigate",
    mitigationDuty: true,
    mitigationDetails: "Landlord has affirmative duty to mitigate — cannot just leave unit empty and sue (Cal. Civ. Code § 1951.2)",
    noticePeriod: "30 days (<1yr tenancy), 60 days (>1yr)",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "Must be 'reasonable estimate of damages' — not a penalty (CC § 1671)",
    statute: "Cal. Civ. Code § 1951.2",
    notes: "CA is tenant-friendly. Landlord MUST try to re-rent. DV victims can break with 30 days notice. Uninhabitable conditions = automatic termination right. Early termination fees that are punitive (not actual damages) are void."
  },
  CO: {
    state: "Colorado",
    abbrev: "CO",
    maxPenalty: "Rent until re-rented or lease end",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (C.R.S. § 38-12-103.5)",
    noticePeriod: "21 days written notice (2025 law change)",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "Capped at 2 months rent if lease has early termination clause",
    statute: "C.R.S. § 38-12-103.5",
    notes: "2024-2025 reforms significantly improved tenant protections. Early termination fee capped at 2 months if included in lease."
  },
  CT: {
    state: "Connecticut",
    abbrev: "CT",
    maxPenalty: "Rent until re-rented, mitigation required",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (Conn. Gen. Stat. § 47a-11a)",
    noticePeriod: "30 days month-to-month",
    militaryException: true,
    dvException: true,
    healthException: false,
    earlyTermFee: "No statutory cap, but must be reasonable",
    statute: "Conn. Gen. Stat. § 47a-11a",
    notes: "CT requires landlord to make reasonable efforts. DV victims can terminate early."
  },
  DC: {
    state: "District of Columbia",
    abbrev: "DC",
    maxPenalty: "Rent until re-rented",
    mitigationDuty: true,
    mitigationDetails: "Strong tenant protections. Landlord must actively re-rent.",
    noticePeriod: "30 days",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "Must be reasonable",
    statute: "DC Code § 42-3505.01",
    notes: "DC is extremely tenant-friendly. Many additional protections beyond federal minimums."
  },
  FL: {
    state: "Florida",
    abbrev: "FL",
    maxPenalty: "Rent for remaining lease term (no mitigation duty!)",
    mitigationDuty: false,
    mitigationDetails: "NO duty to mitigate — landlord can leave unit empty and charge you full remaining rent (Fla. Stat. § 83.595)",
    noticePeriod: "15 days (month-to-month), 60 days (yearly)",
    militaryException: true,
    dvException: true,
    healthException: false,
    earlyTermFee: "No cap. Landlord can charge full remaining rent.",
    statute: "Fla. Stat. § 83.595",
    notes: "⚠️ FLORIDA IS DANGEROUS FOR LEASE BREAKERS. No mitigation duty means landlord can leave unit empty for 8 months and bill you for all 8 months. DV exception requires restraining order."
  },
  GA: {
    state: "Georgia",
    abbrev: "GA",
    maxPenalty: "Remaining rent on lease",
    mitigationDuty: false,
    mitigationDetails: "No statutory duty to mitigate (but some courts have implied it)",
    noticePeriod: "30 days (month-to-month), 60 days (yearly)",
    militaryException: true,
    dvException: false,
    healthException: false,
    earlyTermFee: "No cap",
    statute: "O.C.G.A. § 44-7-50",
    notes: "GA is landlord-friendly. No statutory mitigation duty. Try to negotiate — your best tool is finding the next tenant yourself."
  },
  IL: {
    state: "Illinois",
    abbrev: "IL",
    maxPenalty: "Rent until re-rented, strong mitigation duty",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate damages (735 ILCS 5/9-213.1)",
    noticePeriod: "30 days",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "Must be reasonable, not punitive",
    statute: "735 ILCS 5/9-213.1",
    notes: "IL has strong tenant protections, especially in Chicago (RLTO). DV victims can terminate with 30 days notice."
  },
  IN: {
    state: "Indiana",
    abbrev: "IN",
    maxPenalty: "Remaining rent unless re-rented",
    mitigationDuty: true,
    mitigationDetails: "Landlord has duty to mitigate (Ind. Code § 32-31-1-6)",
    noticePeriod: "30 days month-to-month",
    militaryException: true,
    dvException: false,
    healthException: false,
    earlyTermFee: "No statutory cap",
    statute: "Ind. Code § 32-31-1-6",
    notes: "Indiana requires mitigation. Landlord cannot just let the unit sit empty."
  },
  MA: {
    state: "Massachusetts",
    abbrev: "MA",
    maxPenalty: "Rent until re-rented (strong mitigation)",
    mitigationDuty: true,
    mitigationDetails: "Landlord MUST mitigate. Cannot collect double rent. (M.G.L. ch. 186 § 15B)",
    noticePeriod: "30 days or one rental period",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "Limited. Cannot exceed actual damages.",
    statute: "M.G.L. ch. 186 § 15B",
    notes: "MA is very tenant-friendly. Landlord cannot keep security deposit + charge remaining rent if they re-rent. DV victims have explicit early termination rights."
  },
  MI: {
    state: "Michigan",
    abbrev: "MI",
    maxPenalty: "Remaining rent, but mitigation expected",
    mitigationDuty: true,
    mitigationDetails: "Duty to mitigate implied by courts (Fox v. Roethlisberger)",
    noticePeriod: "30 days month-to-month",
    militaryException: true,
    dvException: false,
    healthException: false,
    earlyTermFee: "No statutory cap",
    statute: "MCL 554.601b",
    notes: "Michigan courts generally require mitigation even though it's not explicitly codified."
  },
  MN: {
    state: "Minnesota",
    abbrev: "MN",
    maxPenalty: "Rent until re-rented",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (Minn. Stat. § 504B.178)",
    noticePeriod: "One rental period",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "Cannot exceed 2 months rent (if included in lease)",
    statute: "Minn. Stat. § 504B.178",
    notes: "MN caps early termination fees. DV victims can break lease with protective order. Very tenant-friendly."
  },
  NJ: {
    state: "New Jersey",
    abbrev: "NJ",
    maxPenalty: "Rent until re-rented (strict mitigation)",
    mitigationDuty: true,
    mitigationDetails: "Landlord MUST mitigate — leading case Sommer v. Kridel (1977)",
    noticePeriod: "30 days",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "Must be reasonable actual damages only",
    statute: "N.J.S.A. 2A:18-53",
    notes: "NJ set the national standard for mitigation duty in Sommer v. Kridel. Landlord absolutely must re-rent."
  },
  NY: {
    state: "New York",
    abbrev: "NY",
    maxPenalty: "Rent until re-rented (mitigation required since 2019)",
    mitigationDuty: true,
    mitigationDetails: "Since HSTPA 2019, landlord must mitigate damages (RPL § 227-e)",
    noticePeriod: "30 days (<1yr), 60 days (1-2yr), 90 days (>2yr)",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "No cap, but mitigation significantly limits actual liability",
    statute: "RPL § 227-e",
    notes: "2019 HSTPA was a game-changer for NY tenants. Previously no mitigation duty. Now landlord must actively try to re-rent. NYC has additional protections."
  },
  NC: {
    state: "North Carolina",
    abbrev: "NC",
    maxPenalty: "Remaining rent unless re-rented",
    mitigationDuty: true,
    mitigationDetails: "Duty to mitigate (N.C.G.S. § 42-36.2)",
    noticePeriod: "7 days (week-to-week), 30 days (month-to-month)",
    militaryException: true,
    dvException: false,
    healthException: false,
    earlyTermFee: "No statutory cap",
    statute: "N.C.G.S. § 42-36.2",
    notes: "NC requires mitigation but doesn't cap early termination fees."
  },
  OH: {
    state: "Ohio",
    abbrev: "OH",
    maxPenalty: "Remaining rent, mitigation required",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (ORC § 5321.16)",
    noticePeriod: "30 days month-to-month",
    militaryException: true,
    dvException: true,
    healthException: false,
    earlyTermFee: "No statutory cap",
    statute: "ORC § 5321.16",
    notes: "Ohio requires mitigation. DV victims can terminate with 30 days notice + court order."
  },
  OR: {
    state: "Oregon",
    abbrev: "OR",
    maxPenalty: "1.5 months rent max early termination fee",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (ORS 90.410)",
    noticePeriod: "30 days",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "Capped at 1.5 months rent (ORS 90.302)",
    statute: "ORS 90.302",
    notes: "Oregon has one of the BEST caps for tenants — max 1.5 months rent as early termination fee. DV victims can break with 14 days notice."
  },
  PA: {
    state: "Pennsylvania",
    abbrev: "PA",
    maxPenalty: "Remaining rent, mitigation varies by court",
    mitigationDuty: false,
    mitigationDetails: "No clear statutory duty, but Philadelphia requires mitigation",
    noticePeriod: "15 days (month-to-month, per lease)",
    militaryException: true,
    dvException: false,
    healthException: false,
    earlyTermFee: "No cap",
    statute: "68 Pa.C.S. § 250.501",
    notes: "PA law is mixed — no statewide mitigation duty, but Philadelphia has its own tenant-friendly rules."
  },
  TX: {
    state: "Texas",
    abbrev: "TX",
    maxPenalty: "Remaining rent unless re-rented",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (Tex. Prop. Code § 91.006)",
    noticePeriod: "30 days month-to-month",
    militaryException: true,
    dvException: true,
    healthException: false,
    earlyTermFee: "Must be 'reasonable' — typically 2-3 months rent in practice",
    statute: "Tex. Prop. Code § 91.006",
    notes: "TX requires mitigation but doesn't cap fees. DV/sexual assault victims can terminate early. Military exception under SCRA."
  },
  VA: {
    state: "Virginia",
    abbrev: "VA",
    maxPenalty: "Remaining rent unless mitigated",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (Va. Code § 55.1-1251)",
    noticePeriod: "30 days month-to-month",
    militaryException: true,
    dvException: true,
    healthException: false,
    earlyTermFee: "No statutory cap, commonly 2 months",
    statute: "Va. Code § 55.1-1251",
    notes: "Virginia requires mitigation. DV victims can terminate with 30 days notice."
  },
  WA: {
    state: "Washington",
    abbrev: "WA",
    maxPenalty: "Rent until re-rented (strong mitigation)",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (RCW 59.18.310)",
    noticePeriod: "20 days month-to-month",
    militaryException: true,
    dvException: true,
    healthException: true,
    earlyTermFee: "No cap but must be reasonable",
    statute: "RCW 59.18.310",
    notes: "WA is tenant-friendly. DV victims can terminate with proof. Health/safety issues allow termination."
  },
  WI: {
    state: "Wisconsin",
    abbrev: "WI",
    maxPenalty: "Remaining rent, but mitigation required",
    mitigationDuty: true,
    mitigationDetails: "Landlord must mitigate (Wis. Stat. § 704.29)",
    noticePeriod: "28 days month-to-month",
    militaryException: true,
    dvException: true,
    healthException: false,
    earlyTermFee: "No statutory cap",
    statute: "Wis. Stat. § 704.29",
    notes: "Wisconsin requires mitigation. DV victims can break lease."
  }
};

export function getStateList() {
  return Object.entries(STATE_DATA)
    .map(([abbrev, data]) => ({ abbrev, name: data.state }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function calculateExposure(
  stateAbbrev: string,
  monthlyRent: number,
  monthsRemaining: number,
  securityDeposit: number
): {
  worstCase: number;
  bestCase: number;
  likelyCost: number;
  explanation: string;
  mitigationHelp: string;
  state: StateLeaseBreakLaw;
} {
  const state = STATE_DATA[stateAbbrev];
  if (!state) throw new Error("State not found");

  const totalRemaining = monthlyRent * monthsRemaining;

  // Worst case: full remaining rent
  const worstCase = totalRemaining;

  // Best case depends on mitigation duty
  let bestCase: number;
  let likelyCost: number;
  let explanation: string;
  let mitigationHelp: string;

  if (state.mitigationDuty) {
    // With mitigation, best case is ~1-2 months (time to re-rent)
    const reRentTime = Math.min(2, monthsRemaining);
    bestCase = monthlyRent * reRentTime;
    // Likely cost: 2-3 months in mitigation states
    likelyCost = monthlyRent * Math.min(3, monthsRemaining);
    explanation = `${state.state} requires your landlord to actively try to re-rent your unit (${state.statute}). This means your actual liability is likely limited to 1-3 months rent — the time it takes to find a new tenant. Your worst case is ${monthsRemaining} months ($${totalRemaining.toLocaleString()}), but with mitigation, expect $${bestCase.toLocaleString()}-$${likelyCost.toLocaleString()}.`;
    mitigationHelp = state.mitigationDetails;
  } else {
    // No mitigation: landlord can sit on empty unit
    bestCase = monthlyRent * 2; // If you negotiate
    likelyCost = totalRemaining;
    explanation = `⚠️ WARNING: ${state.state} does NOT require your landlord to re-rent your unit. They can legally leave it empty and bill you for the full remaining ${monthsRemaining} months ($${totalRemaining.toLocaleString()}). This is the worst-case scenario for lease-breakers. You need to negotiate or find a replacement tenant yourself.`;
    mitigationHelp = state.mitigationDetails;
  }

  // Subtract security deposit from costs
  bestCase = Math.max(0, bestCase - securityDeposit);
  likelyCost = Math.max(0, likelyCost - securityDeposit);
  const worstCaseNet = Math.max(0, worstCase - securityDeposit);

  return {
    worstCase: worstCaseNet,
    bestCase,
    likelyCost,
    explanation,
    mitigationHelp,
    state,
  };
}
