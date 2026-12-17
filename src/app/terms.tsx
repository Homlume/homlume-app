import { LegalScreen } from '@/components/LegalScreen';
import { termsOfUse } from '@/data/legal';

export default function TermsScreen() {
  return <LegalScreen doc={termsOfUse} />;
}
