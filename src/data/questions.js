export const questions = [
  {
    id: "business_type",
    question: "What kind of business do you run?",
    type: "single_select",
    options: [
      { value: "retail", label: "Shop / Retail Store", icon: "🏪" },
      { value: "food", label: "Food Business / Restaurant", icon: "🍽️" },
      { value: "service", label: "Service Business (salon, repair, etc.)", icon: "✂️" },
      { value: "logistics", label: "Logistics / Transport", icon: "🚛" },
      { value: "market", label: "Market Trader", icon: "🛒" },
      { value: "other", label: "Something Else", icon: "💼" },
    ]
  },
  {
    id: "location",
    question: "Where is your business based?",
    type: "single_select",
    options: [
      { value: "lagos", label: "Lagos" },
      { value: "abuja", label: "Abuja" },
      { value: "port_harcourt", label: "Port Harcourt" },
      { value: "kano", label: "Kano" },
      { value: "ibadan", label: "Ibadan" },
      { value: "other_urban", label: "Other city" },
      { value: "rural", label: "Rural / Town area" },
    ]
  },
  {
    id: "staff_count",
    question: "How many people work in your business?",
    type: "single_select",
    options: [
      { value: "solo", label: "Just me" },
      { value: "small", label: "2–5 people" },
      { value: "medium", label: "6–15 people" },
      { value: "large", label: "More than 15" },
    ]
  },
  {
    id: "physical_asset",
    question: "Do you have a physical shop, office or warehouse?",
    type: "single_select",
    options: [
      { value: "yes_owned", label: "Yes — I own the space" },
      { value: "yes_rented", label: "Yes — I rent the space" },
      { value: "mobile", label: "No — I operate on the move" },
      { value: "home", label: "I work from home" },
    ]
  },
  {
    id: "stock_value",
    question: "How much is your stock or equipment roughly worth?",
    type: "single_select",
    options: [
      { value: "low", label: "Under ₦500,000" },
      { value: "mid", label: "₦500k – ₦2 million" },
      { value: "high", label: "₦2 million – ₦10 million" },
      { value: "very_high", label: "Over ₦10 million" },
      { value: "none", label: "I don't hold much stock" },
    ]
  },
  {
    id: "biggest_fear",
    question: "What worries you most about your business?",
    type: "single_select",
    options: [
      { value: "fire_flood", label: "Fire or flood destroying everything", icon: "🔥" },
      { value: "theft", label: "Theft or break-in", icon: "🔓" },
      { value: "staff_injury", label: "A staff member getting hurt", icon: "🏥" },
      { value: "customer_complaint", label: "A customer suing me", icon: "⚖️" },
      { value: "equipment_breakdown", label: "My equipment breaking down", icon: "🔧" },
    ]
  },
  {
    id: "current_coverage",
    question: "Do you currently have any business insurance?",
    type: "single_select",
    options: [
      { value: "none", label: "No, none at all" },
      { value: "unsure", label: "I'm not sure" },
      { value: "some", label: "Yes, but I'm not sure it's enough" },
      { value: "yes", label: "Yes, I'm fully covered" },
    ]
  }
]

export function getQuestion(index) {
  return questions[index] || null
}

export function getTotalQuestions() {
  return questions.length
}
