import { PlaceholderScreen } from '@/components/PlaceholderScreen';

export default function HomeScreen() {
  return (
    <PlaceholderScreen
      icon="home"
      title="Welcome home"
      intro="Owning a home, made clear. Your next step and your progress will show up here."
      comingSoon={['Your next step on the path to owning', 'Your progress so far', 'A short tip of the day']}
    />
  );
}
