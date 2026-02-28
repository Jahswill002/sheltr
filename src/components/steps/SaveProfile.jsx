import { useState } from 'react';
import { useProfiler } from '../../hooks/useProfiler';
import { saveProfile, generateShareText } from '../../utils/storage';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export function SaveProfile() {
  const { state } = useProfiler();
  const { answers, risks, score, matchedInsurances } = state;
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    const profile = {
      answers,
      risks,
      score,
      matchedInsurances,
    };

    const success = saveProfile(profile);
    if (success) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const handleShare = () => {
    const profile = { answers, risks, score };
    const shareText = generateShareText(profile);

    if (navigator.share) {
      navigator.share({
        title: 'My Sheltr Risk Assessment',
        text: shareText,
      }).catch(err => {
        // Fallback if share fails
        copyToClipboard(shareText);
      });
    } else {
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Results copied to clipboard!');
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Card className="border-2 border-amber/20 bg-amber/5">
        <h3 className="text-2xl font-display font-bold text-dark mb-4">
          Keep your results safe
        </h3>

        <p className="text-base text-dark/80 mb-6">
          Save your risk profile so you can come back to it anytime. It's stored on your device only.
        </p>

        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            onClick={handleSave}
            className={saved ? 'bg-green-500' : ''}
          >
            {saved ? '✓ Saved to this device' : 'Save My Profile'}
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={handleShare}
          >
            Share Results via WhatsApp
          </Button>
        </div>
      </Card>

      <div className="mt-12 text-center p-6 bg-light-green rounded-card">
        <p className="text-sm text-dark/80 mb-4">
          <strong>What's next?</strong>
        </p>
        <ol className="text-sm text-dark/80 space-y-2 text-left inline-block">
          <li>1. Call or visit one of the providers above</li>
          <li>2. Tell them what insurance you need (from above)</li>
          <li>3. Get a quote and compare prices</li>
          <li>4. Choose coverage that fits your budget</li>
        </ol>
      </div>
    </div>
  );
}
