export const insuranceTypes = [
  {
    id: "fire_and_special_perils",
    name: "Fire & Special Perils Insurance",
    plain_name: "Protection against fire, flood and damage",
    one_liner: "Covers your shop, stock and equipment if fire, flooding or storm causes damage.",
    covers: ["Shop contents", "Stock", "Equipment", "Building (if owned)"],
    does_not_cover: ["Staff injuries", "Customer claims"],
    best_for: ["retail", "food", "market"],
    cost_guide: "Typically ₦15,000 – ₦80,000/year depending on stock value",
    icon: "🔥"
  },
  {
    id: "burglary_theft",
    name: "Burglary & Theft Insurance",
    plain_name: "Protection if your stock is stolen",
    one_liner: "Covers the value of goods stolen in a break-in or robbery at your premises.",
    covers: ["Stock", "Cash on premises", "Equipment"],
    does_not_cover: ["Theft by staff", "Goods in transit"],
    best_for: ["retail", "market", "service"],
    cost_guide: "Typically ₦10,000 – ₦50,000/year",
    icon: "🔓"
  },
  {
    id: "employers_liability",
    name: "Employers' Liability Insurance",
    plain_name: "Protection if a staff member gets hurt at work",
    one_liner: "Covers legal costs and compensation if an employee is injured or falls ill because of work.",
    covers: ["Medical costs", "Legal defence", "Compensation payouts"],
    does_not_cover: ["Injuries outside work", "Pre-existing conditions"],
    best_for: ["all_with_staff"],
    cost_guide: "Typically ₦20,000 – ₦100,000/year based on staff count",
    legal_note: "Required by Nigerian law for businesses with employees.",
    icon: "🏥"
  },
  {
    id: "public_liability",
    name: "Public Liability Insurance",
    plain_name: "Protection if a customer gets hurt or sues you",
    one_liner: "Covers legal costs if a customer is injured on your premises or blames your product for causing them harm.",
    covers: ["Legal fees", "Compensation claims", "Court costs"],
    does_not_cover: ["Staff injuries (see Employers' Liability)", "Damage to your own property"],
    best_for: ["retail", "food", "service"],
    cost_guide: "Typically ₦15,000 – ₦60,000/year",
    icon: "⚖️"
  },
  {
    id: "equipment_breakdown",
    name: "Equipment Breakdown Insurance",
    plain_name: "Protection when your equipment stops working",
    one_liner: "Covers repair or replacement costs when key equipment breaks down unexpectedly.",
    covers: ["Generators", "Refrigerators", "Machinery", "Vehicles (commercial)"],
    does_not_cover: ["Normal wear and tear", "Equipment older than 10 years (varies)"],
    best_for: ["service", "food", "logistics"],
    cost_guide: "Typically ₦12,000 – ₦45,000/year",
    icon: "🔧"
  },
  {
    id: "business_interruption",
    name: "Business Interruption Insurance",
    plain_name: "Protection when your business has to shut down",
    one_liner: "Covers lost profits if your business is forced to close due to fire, flood, or other covered disaster.",
    covers: ["Lost profit during shutdown", "Fixed costs (rent, salaries)", "Rebuilding expenses"],
    does_not_cover: ["Normal business losses", "Circumstances on your control"],
    best_for: ["retail", "food", "service"],
    cost_guide: "Typically ₦25,000 – ₦100,000/year",
    icon: "🏢"
  }
];

export function getInsuranceType(id) {
  return insuranceTypes.find(type => type.id === id);
}

export function getInsuranceTypesForRisks(riskIds) {
  const typeMap = {
    fire_damage: ["fire_and_special_perils"],
    theft: ["burglary_theft"],
    employer_liability: ["employers_liability"],
    public_liability: ["public_liability"],
    equipment_breakdown: ["equipment_breakdown"],
    business_interruption: ["business_interruption"]
  };

  const typeIds = new Set();
  riskIds.forEach(riskId => {
    const types = typeMap[riskId] || [];
    types.forEach(type => typeIds.add(type));
  });

  return Array.from(typeIds)
    .map(id => getInsuranceType(id))
    .filter(Boolean);
}
