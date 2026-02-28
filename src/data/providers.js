export const providers = [
  {
    id: "leadway_assurance",
    name: "Leadway Assurance",
    logo: "LA",
    types: ["fire_and_special_perils", "burglary_theft", "employers_liability", "public_liability"],
    claim_ease: 4,
    sme_friendly: true,
    description: "One of Nigeria's largest and most established insurers. Known for reliable claims processing and widespread branch network.",
    how_to_buy: "Walk into any Leadway branch or visit leadway.com to get a quote online.",
    phone: "0700-5323-9296",
    website: "https://leadway.com",
  },
  {
    id: "axa_mansard",
    name: "AXA Mansard",
    logo: "AXA",
    types: ["fire_and_special_perils", "burglary_theft", "public_liability", "equipment_breakdown"],
    claim_ease: 4,
    sme_friendly: true,
    description: "International insurer with strong Nigerian presence. Good digital experience and responsive customer support.",
    how_to_buy: "Get a quote at axamansard.com or call their SME helpline.",
    phone: "0700-292-6273",
    website: "https://axamansard.com",
  },
  {
    id: "coronation_insurance",
    name: "Coronation Insurance",
    logo: "CI",
    types: ["fire_and_special_perils", "employers_liability", "burglary_theft"],
    claim_ease: 3,
    sme_friendly: true,
    description: "Reputable Nigerian insurer with competitive SME packages and a growing digital presence.",
    how_to_buy: "Contact them via coronationinsurance.com.ng or visit a branch.",
    phone: "01-280-5000",
    website: "https://coronationinsurance.com.ng",
  },
  {
    id: "aiico_insurance",
    name: "AIICO Insurance",
    logo: "AI",
    types: ["fire_and_special_perils", "burglary_theft", "employers_liability", "equipment_breakdown"],
    claim_ease: 3,
    sme_friendly: true,
    description: "One of Nigeria's oldest insurers with broad product range and nationwide branch presence.",
    how_to_buy: "Visit aiico.com.ng or walk into any AIICO branch.",
    phone: "01-270-1700",
    website: "https://aiico.com.ng",
  },
];

export function getProvidersForInsuranceType(insuranceTypeId) {
  return providers.filter(provider =>
    provider.types.includes(insuranceTypeId)
  );
}

export function getProvider(id) {
  return providers.find(provider => provider.id === id);
}

export function getStarRating(ease) {
  return "★".repeat(ease) + "☆".repeat(5 - ease);
}
