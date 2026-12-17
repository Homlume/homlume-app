/**
 * Icons drawn from the Figma file (App screens v1 > Components).
 * The Tools (calculator) icon is not in Figma yet, so it is drawn in the same
 * 24px, 2px-line style as the other tab icons.
 */
import Svg, { Circle, ClipPath, Defs, G, Path, Rect } from 'react-native-svg';

import { colors } from '@/theme';

type TabIconProps = { color?: string; size?: number };

const line = {
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  fill: 'none',
} as const;

/** Figma: Icon / Tab / Home (21:1089) */
export function HomeIcon({ color = colors.mutedText, size = 24 }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M3 11.5L12 4L21 11.5" stroke={color} {...line} />
      <Path d="M5.5 10V19.5H18.5V10" stroke={color} {...line} />
      <Path d="M10 19.5V14.5H14V19.5" stroke={color} {...line} />
    </Svg>
  );
}

/** Figma: Icon / Tab / Learn (21:1093) */
export function LearnIcon({ color = colors.mutedText, size = 24 }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 6.5C10.5 5 8 4.5 4 4.5V18.5C8 18.5 10.5 19 12 20.5C13.5 19 16 18.5 20 18.5V4.5C16 4.5 13.5 5 12 6.5Z"
        stroke={color}
        {...line}
      />
      <Path d="M12 6.5V20.5" stroke={color} {...line} />
    </Svg>
  );
}

/** Not in Figma yet: calculator in the same style as the other tab icons. */
export function ToolsIcon({ color = colors.mutedText, size = 24 }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={5} y={3} width={14} height={18} rx={2.5} stroke={color} {...line} />
      <Path d="M8.5 7.5H15.5" stroke={color} {...line} />
      <Path
        d="M9 12H9.01M12 12H12.01M15 12H15.01M9 16H9.01M12 16H12.01M15 16H15.01"
        stroke={color}
        {...line}
      />
    </Svg>
  );
}

/** Figma: Icon / Tab / Profile (21:1104) */
export function ProfileIcon({ color = colors.mutedText, size = 24 }: TabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M16 8C16 10.2091 14.2091 12 12 12C9.79086 12 8 10.2091 8 8C8 5.79086 9.79086 4 12 4C14.2091 4 16 5.79086 16 8Z"
        stroke={color}
        {...line}
      />
      <Path d="M4 20C5.5 16.5 8.5 15 12 15C15.5 15 18.5 16.5 20 20" stroke={color} {...line} />
    </Svg>
  );
}

const CHECK = 'M13.6778 26.1166L22.095 34.8221L37.8771 17.4111';
const DISC =
  'M25.2514 52.2332C39.1974 52.2332 50.5028 40.5404 50.5028 26.1166C50.5028 11.6928 39.1974 0 25.2514 0C11.3054 0 0 11.6928 0 26.1166C0 40.5404 11.3054 52.2332 25.2514 52.2332Z';

/** Figma: Kit / Check done (10:174). Yellow disc with a navy check. */
export function CheckDone({ height = 22 }: { height?: number }) {
  return (
    <Svg width={(height * 50.5) / 52.23} height={height} viewBox="0 0 51 53" fill="none">
      <Path d={DISC} fill={colors.yellow} />
      <Path
        d={CHECK}
        stroke={colors.navy}
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Figma: Kit / Check navy (10:175). Navy disc with a yellow check (used for "I agree"). */
export function CheckNavy({ height = 20, checked = true }: { height?: number; checked?: boolean }) {
  return (
    <Svg width={(height * 50.5) / 52.23} height={height} viewBox="0 0 51 53" fill="none">
      {checked ? (
        <>
          <Path d={DISC} fill={colors.navy} />
          <Path
            d={CHECK}
            stroke={colors.yellow}
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <Path d={DISC} fill={colors.white} stroke={colors.border} strokeWidth={4} />
      )}
    </Svg>
  );
}

/** Figma: Hero icon (21:1245) on the Welcome screen: roof, chimney and check on navy. */
export function HeroIcon({ width = 200 }: { width?: number }) {
  return (
    <Svg width={width} height={(width * 196) / 200} viewBox="0 0 200 196" fill="none">
      <G clipPath="url(#hero-clip)">
        <Path
          d="M156 0H44C19.6995 0 0 19.3055 0 43.12V152.88C0 176.695 19.6995 196 44 196H156C180.301 196 200 176.695 200 152.88V43.12C200 19.3055 180.301 0 156 0Z"
          fill={colors.navy}
        />
        <Path
          d="M139 58.8H131C129.343 58.8 128 60.1163 128 61.74V87.22C128 88.8437 129.343 90.16 131 90.16H139C140.657 90.16 142 88.8437 142 87.22V61.74C142 60.1163 140.657 58.8 139 58.8Z"
          fill={colors.white}
        />
        <Path
          d="M40 111.72L100 58.8L160 111.72"
          stroke={colors.white}
          strokeWidth={12.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M100 150.92C113.255 150.92 124 140.39 124 127.4C124 114.41 113.255 103.88 100 103.88C86.7452 103.88 76 114.41 76 127.4C76 140.39 86.7452 150.92 100 150.92Z"
          fill={colors.yellow}
        />
        <Path
          d="M89 127.4L97 135.24L112 119.56"
          stroke={colors.navy}
          strokeWidth={4.9}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="hero-clip">
          <Rect width={200} height={196} fill={colors.white} />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

/** Figma: Bullet (22:625). An 8px navy dot centred on a 22px text line. */
export function Bullet() {
  return (
    <Svg width={8} height={22} viewBox="0 0 8 22" fill="none">
      <Circle cx={4} cy={11} r={4} fill={colors.navy} />
    </Svg>
  );
}
