import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TouchableOpacity, Text } from 'react-native';

import { AuthUser } from '../../features/auth/auth.types';

import HomeScreen from '../../screens/HomeScreen';
import StudyScreen from '../../screens/StudyScreen';
import MealScreen from '../../screens/MealScreen';
import WorkoutScreen from '../../screens/WorkoutScreen';
import SettingsScreen from '../../screens/SettingsScreen';
import LeaderboardScreen from '../../screens/LeaderboardScreen';

import StudyDetailScreen from '../../screens/StudyDetailScreen';
import MealDetailScreen from '../../screens/MealDetailScreen';
import WorkoutDetailScreen from '../../screens/WorkoutDetailScreen';

import { colors } from '../../theme/colors';

export type MainTabParamList = {
  Home: undefined;
  Study: undefined;
  Meal: undefined;
  Workout: undefined;
  Leaderboard: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  Settings: undefined;

  StudyDetail: {
    id: string;
  };

  MealDetail: {
    id: string;
  };

  WorkoutDetail: {
    id: string;
  };
};

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<MainStackParamList>();

interface MainNavigatorProps {
  user: AuthUser;
  onLogout: () => void;
}

interface MainTabsProps extends MainNavigatorProps {
  onOpenSettings: () => void;
}

function MainTabs({
  user,
  onLogout,
  onOpenSettings,
}: MainTabsProps) {

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.background,
      }}
    >

      <Tab.Screen
        name="Home"
        options={{
          title: 'Home',
          headerRight: () => (
            <TouchableOpacity
              onPress={onOpenSettings}
              style={{ marginRight: 12 }}
            >
              <Text
                style={{
                  color: colors.background,
                  fontSize: 15,
                  fontWeight: '600',
                }}
              >
                Settings
              </Text>
            </TouchableOpacity>
          ),
        }}
      >
        {() => (
          <HomeScreen user={user} />
        )}
      </Tab.Screen>

      <Tab.Screen name="Study">
        {() => (
          <StudyScreen
            user={user}
            onLogout={onLogout}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Meal">
        {() => (
          <MealScreen
            user={user}
            onLogout={onLogout}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Workout">
        {() => (
          <WorkoutScreen
            user={user}
            onLogout={onLogout}
          />
        )}
      </Tab.Screen>

    </Tab.Navigator>
  );
}

export default function MainNavigator({
  user,
  onLogout,
}: MainNavigatorProps) {

  return (
    <Stack.Navigator>

      <Stack.Screen
        name="MainTabs"
        options={{
          headerShown: false,
        }}
      >
        {({ navigation }) => (
          <MainTabs
            user={user}
            onLogout={onLogout}
            onOpenSettings={() => navigation.navigate('Settings')}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="Settings"
        options={{
          title: 'Settings',
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.background,
        }}
      >
        {() => (
          <SettingsScreen
            onLogout={onLogout}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="Leaderboard"
        component={LeaderboardScreen}
        options={{
          title: 'Leaderboard',
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.background,
        }}
      />

      <Stack.Screen
        name="StudyDetail"
        component={StudyDetailScreen}
        options={{ title: 'Study details' }}
      />

      <Stack.Screen
        name="MealDetail"
        component={MealDetailScreen}
        options={{ title: 'Meal details' }}
      />

      <Stack.Screen
        name="WorkoutDetail"
        component={WorkoutDetailScreen}
        options={{ title: 'Workout details' }}
      />

    </Stack.Navigator>
  );
}