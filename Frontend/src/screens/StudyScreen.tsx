import { AuthUser } from '../features/auth/auth.types';
import { logout } from '../features/auth/auth.api';
import { useEffect, useState } from 'react';
import { api } from '../services/api';
import * as ImagePicker from 'expo-image-picker';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';

import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

import {
  useNavigation,
} from '@react-navigation/native';

import {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import {
  MainStackParamList,
} from '../app/navigation/MainNavigator';

type StudyNavigationProp = NativeStackNavigationProp<MainStackParamList>;

interface Study {
  _id: string;
  title: string;
  durationHours: number;
  notes: string;
  imagePath: string;
  //date?: Date;
}

interface StudyScreenProps {
  user: AuthUser;
  onLogout: () => void;
}

export default function StudyScreen({
  user,
  onLogout,
}: StudyScreenProps) {

  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const navigation = useNavigation<StudyNavigationProp>();

  const [title, setTitle] = useState('');
  const [durationHours, setDurationHours] = useState('');
  const [notes, setNotes] = useState('');

  const [studies, setStudies] = useState<Study[]>([]);
  const [loadingStudies, setLoadingStudies] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      const asset = result.assets[0];

      setImageUri(asset.uri);
      setImageName(asset.fileName ?? 'study-image.jpg');

      if (asset.file) {
        setImageFile(asset.file);
      }
    }
  }

  function getImageUrl(imagePath: string) {
    return `http://localhost:3000/${imagePath.replace(/\\/g, '/')}`;
  }

  async function fetchStudies() {
    try {
      setLoadingStudies(true);

      const response = await api.get('/study/all');

      setStudies(response.data.studies);
    } catch (error) {
      console.error('Failed to fetch studies:', error);
      setError('Could not load studies.');
    } finally {
      setLoadingStudies(false);
    }
  }

  useEffect(() => {
    fetchStudies();
  }, []);

  async function handleStudyCreate() {
    setError('');
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append(
        'study',
        JSON.stringify({
          title,
          durationHours,
          notes,
        })
      );

      if (imageFile) {
        formData.append(
          'studyImage',
          imageFile
        );
      }

      await api.post('/study/create', formData);

      setTitle('');
      setDurationHours('');
      setNotes('');
      setImageUri(null);
      setImageName(null);
      setImageFile(null);

      await fetchStudies();

    } catch (error) {
      console.error('Study creation failed:', error);
      setError('Study could not be created.');
    } finally {
      setLoading(false);
    }
  }

  function renderStudy({ item }: { item: Study }) {
    return (
      <TouchableOpacity
        style={styles.studyCard}
        onPress={() => {
          navigation.navigate('StudyDetail', {
            id: item._id,
          });
        }}
      >
        <View style={styles.studyCardContent}>

          {/* INFORMATION - approximately 2/3 of the card */}
          <View style={styles.studyInfoContainer}>
            <Text style={styles.studyTitle}>
              {item.title}
            </Text>

            <Text style={styles.studyInfo}>
              Duration hours: {item.durationHours} h
            </Text>

            <Text style={styles.studyInfo}>
              Note: {item.notes}
            </Text>
          </View>

          {/* IMAGE - approximately 1/3 of the card */}
          <View style={styles.studyImageContainer}>
            {item.imagePath ? (
              <Image
                source={{
                  uri: getImageUrl(item.imagePath),
                }}
                style={styles.studyImage}
              />
            ) : (
              <View style={styles.noImage}>
                <Text style={styles.noImageText}>
                  No image
                </Text>
              </View>
            )}
          </View>

        </View>
      </TouchableOpacity>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.content}>
        <Text style={styles.title}>
          Studies
        </Text>
        <Text style={styles.subtitle}>
          View and add your studies.
        </Text>
        <View style={styles.mainContent}>

          {/* LEFT - MEAL LIST */}
          <View style={styles.listSection}>

            <Text style={styles.sectionTitle}>
              Your studies
            </Text>

            {loadingStudies ? (
              <ActivityIndicator size="large" />
            ) : studies.length === 0 ? (
              <Text style={styles.emptyText}>
                You don't have any studies yet.
              </Text>
            ) : (
              <FlatList
                data={studies}
                keyExtractor={(item) => item._id}
                renderItem={renderStudy}
                showsVerticalScrollIndicator={true}
              />
            )}
          </View>

          {/* RIGHT - FORM */}
          <View style={styles.formSection}>

            <Text style={styles.sectionTitle}>
              Add a study
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Study title"
              value={title}
              onChangeText={setTitle}
              editable={!loading}
            />

            <TextInput
              style={styles.input}
              placeholder="Amount of hours"
              value={durationHours}
              onChangeText={setDurationHours}
              keyboardType="numeric"
              editable={!loading}
            />

            <TextInput
              style={styles.input}
              placeholder="Notes"
              value={notes}
              onChangeText={setNotes}
              editable={!loading}
            />

            <TouchableOpacity
              style={styles.imageButton}
              onPress={pickImage}
              disabled={loading}
            >
              <Text style={styles.imageButtonText}>
                {imageUri ? 'Change image' : 'Choose image'}
              </Text>
            </TouchableOpacity>

            {imageUri && (
              <Image
                source={{ uri: imageUri }}
                style={styles.previewImage}
              />
            )}

            {error ? (
              <Text style={styles.error}>
                {error}
              </Text>
            ) : null}

            <TouchableOpacity
              style={[
                styles.button,
                loading && styles.buttonDisabled,
              ]}
              onPress={handleStudyCreate}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>
                  Confirm
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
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

  mainContent: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.xl,
  },

  listSection: {
    flex: 1,
    minWidth: 0,
  },

  formSection: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },

  studyCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  studyCardContent: {
    flexDirection: 'row',
  },

  studyImageContainer: {
    width: '33%',
    height: 120,
    marginRight: spacing.md,
  },

  studyImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    resizeMode: 'cover',
  },

  noImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },

  noImageText: {
    color: colors.textSecondary,
    fontSize: 13,
  },

  studyInfoContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  studyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },

  studyInfo: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },

  emptyText: {
    color: colors.textSecondary,
    fontSize: 15,
  },

  input: {
    height: 50,
    borderWidth: 2,
    color: colors.text,
    borderColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    marginBottom: spacing.md,
    fontSize: 16,
  },

  error: {
    color: colors.error,
    marginBottom: spacing.md,
  },

  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  imageButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 10,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },

  imageButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },

  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: spacing.md,
  },
});
