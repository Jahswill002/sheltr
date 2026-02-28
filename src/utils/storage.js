const STORAGE_KEY = 'sheltr_profile';

export function saveProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...profile,
      savedAt: new Date().toISOString(),
    }));
    return true;
  } catch (error) {
    console.error('Failed to save profile:', error);
    return false;
  }
}

export function loadProfile() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Failed to load profile:', error);
    return null;
  }
}

export function clearProfile() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear profile:', error);
    return false;
  }
}

export function generateShareText(profile) {
  const { answers, risks, score } = profile;
  let text = "📌 Sheltr Risk Assessment Summary\n━━━━━━━━━━━━━━━━━━\n\n";

  text += `Business Type: ${answers.business_type}\n`;
  text += `Location: ${answers.location}\n`;
  text += `Staff Count: ${answers.staff_count}\n`;
  text += `Stock Value: ${answers.stock_value}\n\n`;

  text += `⚠️ Your Protection Score: ${score}/100\n\n`;

  if (risks && risks.length > 0) {
    text += "🔍 Top Risks Identified:\n";
    risks.forEach((risk) => {
      text += `• ${risk.name} (${risk.severity.toUpperCase()})\n`;
    });
  }

  text += "\n💡 Next Steps:\nVisit Sheltr to see recommended insurance types and local providers.\n";

  return text;
}
