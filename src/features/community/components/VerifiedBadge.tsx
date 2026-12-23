/** "Verified by instructor" marker (S19 cards, S20 post and replies). */
import { View } from 'react-native';
import { BadgeCheck } from 'lucide-react-native';

import { Text } from '@/components/ui/Text';
import { useTheme } from '@/theme';

export function VerifiedBadge() {
  const theme = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: theme.spacing.one,
        paddingHorizontal: theme.spacing.two,
        paddingVertical: 2,
        borderRadius: theme.radius.full,
        backgroundColor: theme.colors.primary,
      }}
    >
      <BadgeCheck size={12} color={theme.colors.primaryForeground} />
      <Text variant="tiny" style={{ color: theme.colors.primaryForeground }}>
        Verified by instructor
      </Text>
    </View>
  );
}
