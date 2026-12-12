import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { PlatformColor, type ColorValue } from 'react-native';
import type { SFSymbol } from 'sf-symbols-typescript';

type IconProps = {
  name: SFSymbol;
  size?: number;
  weight?: SymbolViewProps['weight'];
  color?: ColorValue;
};

/** An SF Symbol in the app's accent colour, unless told otherwise. */
export function Icon({ name, size = 24, weight, color }: IconProps) {
  return (
    <SymbolView
      name={name}
      size={size}
      weight={weight}
      tintColor={color ?? PlatformColor('systemBlue')}
    />
  );
}
