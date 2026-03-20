import { StateLeaseBreakLaw } from './state-data';

export interface LeaseBreakInput {
  tenantName: string;
  tenantAddress: string;
  landlordName: string;
  landlordAddress: string;
  unitAddress: string;
  stateAbbrev: string;
  monthlyRent: number;
  leaseEndDate: string;
  moveOutDate: string;
  reason: string;
  reasonDetails?: string;
}

export function generateLeaseBreakLetter(
  input: LeaseBreakInput,
  stateLaw: StateLeaseBreakLaw
): string {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const moveOut = new Date(input.moveOutDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const leaseEnd = new Date(input.leaseEndDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  let reasonSection = '';
  switch (input.reason) {
    case 'relocation':
      reasonSection = `I am writing to provide formal notice that I must vacate the premises due to a job relocation/personal relocation that requires me to move from the area. While I understand this constitutes early termination of our lease agreement (which runs through ${leaseEnd}), I am providing this advance written notice to allow adequate time for re-rental of the unit.`;
      break;
    case 'military':
      reasonSection = `I am writing to provide formal notice of early lease termination pursuant to the Servicemembers Civil Relief Act (SCRA), 50 U.S.C. § 3955. I have received ${input.reasonDetails || 'military orders requiring relocation'}. Under federal law, this lease terminates 30 days after the next rent payment is due following delivery of this notice.`;
      break;
    case 'domestic_violence':
      reasonSection = `I am writing to exercise my right to early lease termination under ${stateLaw.state} law${stateLaw.dvException ? ` (${stateLaw.statute})` : ''} due to domestic violence/sexual assault concerns. ${stateLaw.dvException ? 'Enclosed please find supporting documentation as required by state law.' : 'While this state does not have a specific DV termination statute, I am requesting early release on these grounds.'}`;
      break;
    case 'uninhabitable':
      reasonSection = `I am writing to provide notice of lease termination due to uninhabitable conditions at the premises. Despite previous requests for repair, the following conditions persist: ${input.reasonDetails || '[specific conditions]'}. Under ${stateLaw.statute} and the implied warranty of habitability, a tenant may terminate when a landlord fails to maintain habitable conditions.`;
      break;
    case 'financial':
      reasonSection = `I am writing to provide formal notice that I must vacate the premises due to a significant change in financial circumstances. While I understand this constitutes early termination of our lease agreement (which runs through ${leaseEnd}), I am providing this advance written notice and wish to discuss options for minimizing impact to both parties.`;
      break;
    default:
      reasonSection = `I am writing to provide formal notice of my intent to terminate my lease early. My current lease runs through ${leaseEnd}, and I am requesting to vacate by ${moveOut}. ${input.reasonDetails || ''}`;
  }

  const mitigationParagraph = stateLaw.mitigationDuty
    ? `\nPlease be advised that under ${stateLaw.state} law (${stateLaw.statute}), you have a legal duty to mitigate damages by making reasonable efforts to re-rent the unit. ${stateLaw.mitigationDetails} I am willing to cooperate fully with showing the unit to prospective tenants and will ensure the premises are in showing condition.\n`
    : `\nI understand that ${stateLaw.state} law ${stateLaw.mitigationDetails ? `(${stateLaw.mitigationDetails})` : 'does not explicitly require landlord mitigation'}. However, I am willing to assist in finding a replacement tenant and will cooperate with showings to minimize vacancy time.\n`;

  const letter = `${today}

${input.tenantName}
${input.tenantAddress}

VIA CERTIFIED MAIL, RETURN RECEIPT REQUESTED

${input.landlordName}
${input.landlordAddress}

Re: Notice of Early Lease Termination
    Unit: ${input.unitAddress}
    Lease End Date: ${leaseEnd}
    Requested Vacate Date: ${moveOut}

Dear ${input.landlordName},

${reasonSection}
${mitigationParagraph}
I intend to vacate the premises on or before ${moveOut}. I will leave the unit in clean, move-in ready condition. I respectfully request the return of my security deposit in accordance with ${stateLaw.state} law within the statutory timeframe after move-out.

To facilitate a smooth transition, I propose the following:
1. I will continue paying rent through my vacate date of ${moveOut}
2. I will allow reasonable access for showing the unit to prospective tenants
3. I will leave the unit in clean condition, beyond normal wear and tear
4. I am willing to assist in advertising the unit if helpful

I request written acknowledgment of this notice within 10 business days. If you wish to discuss alternative arrangements, I am available at your convenience.

Please direct all correspondence regarding this matter to the address above.

Sincerely,

_________________________
${input.tenantName}
Date: ${today}

---
NOTICE: This letter was sent via certified mail, return receipt requested, on ${today}.
Tracking Number: _______________

cc: Personal records`;

  return letter;
}
