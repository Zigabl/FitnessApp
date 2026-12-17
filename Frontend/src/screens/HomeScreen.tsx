import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AuthUser } from '../features/auth/auth.types';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../app/navigation/MainNavigator';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

type HomeNavigationProp = NativeStackNavigationProp<MainStackParamList>;

interface HomeScreenProps {
  user: AuthUser;
}

interface UserCharacter {
  _id: string;
  name: string;
  health: number;
  strength: number;
  intelligence: number;
}

export default function HomeScreen({ user }: HomeScreenProps) {

  const [character, setCharacter] = useState<UserCharacter | null>(null);
  const [characterLoading, setCharacterLoading] = useState(true);
  const [characterError, setCharacterError] = useState('');
  const navigation = useNavigation<HomeNavigationProp>();

  async function fetchCharacter() {
    try {
      setCharacterLoading(true);
      setCharacterError('');

      const response = await api.get('/userCharacter/get-me');

      setCharacter(response.data.userCharacter);
    } catch (err) {
      console.error('Failed to fetch character:', err);
      setCharacterError('Character could not be loaded.');
    } finally {
      setCharacterLoading(false);
    }
  }

  useEffect(() => {
    fetchCharacter();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>
          Character statistics
        </Text>

        {characterLoading ? (
          <ActivityIndicator color={colors.primary} />
        ) : characterError ? (
          <Text style={styles.error}>
            {characterError}
          </Text>
        ) : character ? (
          <>
            <Text style={styles.characterName}>
              {character.name}
            </Text>

            <Text style={styles.statText}>
              Health: {character.health}
            </Text>

            <Text style={styles.statText}>
              Strength: {character.strength}
            </Text>

            <Text style={styles.statText}>
              Intelligence: {character.intelligence}
            </Text>
          </>
        ) : (
          <Text style={styles.statText}>
            No character found.
          </Text>
        )}
      </View>
      <TouchableOpacity
        style={styles.leaderboardButton}
        onPress={() => navigation.navigate('Leaderboard')}
      >
        <Text style={styles.leaderboardButtonText}>
          Leaderboard
        </Text>
      </TouchableOpacity>
      <View style={styles.content}>
        <Text style={styles.title}>You are signed in!</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  content: {
    padding: spacing.lg,
    //alignItems: 'center',
    //justifyContent: 'center',
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },

  email: {
    fontSize: 16,
    marginBottom: 32,
  },

  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },

  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    width: '100%',
    maxWidth: 360,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },

  leaderboardButton: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 10,
    zIndex: 1,
  },

  leaderboardButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '600',
  },

  statsCard: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 220,
    zIndex: 1,
  },

  statsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },

  characterName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.sm,
  },

  statText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },

  error: {
    color: colors.error,
    fontSize: 14,
  },
});