import { PlaceholderScreen } from '@/components/PlaceholderScreen';

export default function ProfileScreen() {
  return (
    <PlaceholderScreen
      icon="person"
      title="Profile"
      intro="Your details and settings, always in your control."
      comingSoon={['About you', 'Download your data', 'Delete your account']}
    />
  );
}
