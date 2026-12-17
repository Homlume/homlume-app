import { PlaceholderScreen } from '@/components/PlaceholderScreen';

export default function ToolsScreen() {
  return (
    <PlaceholderScreen
      icon="calculator"
      title="Tools"
      intro="Simple tools to help you plan, so there are no surprises."
      comingSoon={['Cost calculator', 'Home buying checklist']}
    />
  );
}
