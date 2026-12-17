import { PlaceholderScreen } from '@/components/PlaceholderScreen';

export default function LearnScreen() {
  return (
    <PlaceholderScreen
      icon="book"
      title="Learn"
      intro="Short, plain-language lessons on buying and owning a home in Canada."
      comingSoon={['Your learning path, step by step', 'Bite-size lessons', 'Mark lessons as done']}
    />
  );
}
