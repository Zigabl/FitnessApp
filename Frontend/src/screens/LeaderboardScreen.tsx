import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { api } from '../services/api';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

interface LeaderboardUser {
  _id: string;
  name: string;
  health: number;
  strength: number;
  intelligence: number;
}

export default function LeaderboardScreen() {
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchLeaderboard() {
    try {
      setLoading(true);
      setError('');

      const response = await api.get(
        '/userCharacter/get-leaderboard'
      );

      setUsers(response.data.leaderboard);
    } catch (err) {
      console.error('Failed to fetch leaderboard:', err);
      setError('Could not load leaderboard.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  function renderUser({ item, index }: { item: LeaderboardUser; index: number }) {
    return (
      <View style={styles.userCard}>
        <View style={styles.userInfoContainer}>
          <Text style={styles.userRank}>
            #{index + 1}
          </Text>

          <Text style={styles.userName}>
            {item.name}
          </Text>

          <Text style={styles.userStat}>
            Health: {item.health}
          </Text>

          <Text style={styles.userStat}>
            Strength: {item.strength}
          </Text>

          <Text style={styles.userStat}>
            Intelligence: {item.intelligence}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>
          Leaderboard
        </Text>

        <Text style={styles.subtitle}>
          Compare your character's stats with other users.
        </Text>

        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>
            Top users
          </Text>

          {loading ? (
            <ActivityIndicator size="large" />
          ) : error ? (
            <Text style={styles.error}>
              {error}
            </Text>
          ) : users.length === 0 ? (
            <Text style={styles.emptyText}>
              There are no users on the leaderboard yet.
            </Text>
          ) : (
            <FlatList
              data={users}
              keyExtractor={(item) => item._id}
              renderItem={renderUser}
              showsVerticalScrollIndicator={true}
            />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flex: 1,
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    padding: spacing.lg,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },

  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },

  listSection: {
    flex: 1,
    minWidth: 0,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },

  userCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  userInfoContainer: {
    flex: 1,
  },

  userRank: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.xs,
  },

  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },

  userStat: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },

  emptyText: {
    color: colors.textSecondary,
    fontSize: 15,
  },

  error: {
    color: colors.error,
    fontSize: 15,
  },
});