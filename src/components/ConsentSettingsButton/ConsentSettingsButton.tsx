'use client';

import { consentBanner } from '@/content/pl';
import { requestConsentSettings } from '@/lib/consent';

type ConsentSettingsButtonProps = {
  className?: string;
};

// Відкликати згоду має бути так само легко, як дати (ст. 7 ч. 3 RODO).
export const ConsentSettingsButton = ({
  className,
}: ConsentSettingsButtonProps) => {
  return (
    <button
      type="button"
      className={className}
      onClick={requestConsentSettings}
    >
      {consentBanner.settingsLabel}
    </button>
  );
};
