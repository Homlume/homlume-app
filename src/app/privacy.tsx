import { LegalScreen } from '@/components/LegalScreen';
import { privacyPolicy } from '@/data/legal';

export default function PrivacyScreen() {
  return <LegalScreen doc={privacyPolicy} />;
}
