export function calculateRisks(answers) {
  const risks = [];

  // Fire / flood risk
  if (["retail", "food", "market"].includes(answers.business_type) &&
    ["yes_owned", "yes_rented"].includes(answers.physical_asset)) {
    risks.push({
      id: "fire_damage",
      name: "Fire & Flood Damage",
      severity: "high",
      icon: "🔥",
      explanation: `Businesses like yours in ${answers.location || 'your area'} face real exposure to fire from electrical faults and flooding during rainy season. Without cover, replacing your stock and equipment comes entirely out of your pocket.`,
      best_for: ["retail", "food", "market"]
    });
  }

  // Theft risk
  if (answers.stock_value !== "none" && answers.stock_value !== "low") {
    risks.push({
      id: "theft",
      name: "Theft & Break-in",
      severity: "high",
      icon: "🔓",
      explanation: `With valuable stock on hand, the risk of theft or break-in is significant. A single incident could wipe out months of profit. Theft insurance protects your inventory and gives you peace of mind.`,
      best_for: ["retail", "market", "service"]
    });
  }

  // Employer liability
  if (["small", "medium", "large"].includes(answers.staff_count)) {
    risks.push({
      id: "employer_liability",
      name: "Staff Injury or Illness",
      severity: "medium",
      icon: "🏥",
      explanation: `If an employee gets hurt on the job, you're legally responsible for their medical care and compensation. This can cost thousands of naira. Employer's Liability insurance covers these costs.`,
      best_for: ["retail", "food", "service", "logistics"]
    });
  }

  // Public liability
  if (["retail", "food", "service"].includes(answers.business_type)) {
    risks.push({
      id: "public_liability",
      name: "Customer Injury or Complaint",
      severity: "medium",
      icon: "⚖️",
      explanation: `A customer could be injured on your premises or claim your product caused them harm, then sue you. Legal defense alone can cost tens of thousands. Public Liability insurance covers this.`,
      best_for: ["retail", "food", "service"]
    });
  }

  // Equipment breakdown
  if (["service", "logistics", "food"].includes(answers.business_type)) {
    risks.push({
      id: "equipment_breakdown",
      name: "Equipment Breakdown",
      severity: "medium",
      icon: "🔧",
      explanation: `Your business relies on key equipment working. If your generator, refrigerator, or vehicle breaks down unexpectedly, repairs can be expensive and your business stops. Equipment breakdown insurance covers repair and replacement costs.`,
      best_for: ["service", "food", "logistics"]
    });
  }

  // Business interruption
  if (answers.stock_value === "high" || answers.stock_value === "very_high") {
    risks.push({
      id: "business_interruption",
      name: "Business Interruption",
      severity: "medium",
      icon: "🏢",
      explanation: `If fire, flood, or other disaster closes your business temporarily, you still have bills to pay but no income coming in. Business Interruption insurance covers lost profit during the shutdown.`,
      best_for: ["retail", "food", "service"]
    });
  }

  // Calculate protection score
  const highRiskCount = risks.filter(r => r.severity === "high").length;
  const mediumRiskCount = risks.filter(r => r.severity === "medium").length;
  const score = Math.max(10, 100 - (highRiskCount * 25) - (mediumRiskCount * 10));

  // Return top 3 risks
  const topRisks = risks.slice(0, 3);

  return {
    risks: topRisks,
    score,
    allRisks: risks
  };
}

export function getRiskSeverityColor(severity) {
  switch (severity) {
    case "high":
      return "text-red-600 bg-red-50";
    case "medium":
      return "text-amber-600 bg-amber-50";
    case "low":
      return "text-green-600 bg-green-50";
    default:
      return "text-gray-600 bg-gray-50";
  }
}

export function getScoreColor(score) {
  if (score < 35) return "#DC2626"; // red
  if (score < 65) return "#EA580C"; // orange
  return "#16A34A"; // green
}

export function getScoreLabel(score) {
  if (score < 35) return "High Risk";
  if (score < 65) return "Moderate Risk";
  return "Lower Risk";
}
