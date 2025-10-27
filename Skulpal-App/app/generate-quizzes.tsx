import { useRouter } from 'expo-router';
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// 1. Define TypeScript type for subjects
type Subject = {
  id: number;
  title: string;
  route: string;
};

const SubjectsScreen: React.FC = () => {
  const router = useRouter();

  // 2. Array of subjects with explicit type
  const subjects: Subject[] = [
    { id: 1, title: 'English Language', route: 'quiz/english-language' },
    { id: 2, title: 'Mathematics', route: 'quiz/mathematics' },
    { id: 3, title: 'Physics', route: 'quiz/physics' },
    { id: 4, title: 'Chemistry', route: 'quiz/chemistry' },
    { id: 5, title: 'Biology', route: 'quiz/biology' },
    { id: 6, title: 'CRE', route: 'quiz/cre' },
    { id: 7, title: 'History', route: 'quiz/history' },
    { id: 8, title: 'Geography', route: 'quiz/geography' },
    { id: 9, title: 'Economics', route: 'quiz/economics' },
    { id: 10, title: 'Agriculture', route: 'quiz/agriculture' },
    { id: 11, title: 'Computer Studies / ICT', route: 'quiz/ict' },
    { id: 12, title: 'Technical Drawing', route: 'quiz/technical-drawing' },
    { id: 13, title: 'Fine Art', route: 'quiz/fine-art' },
    { id: 14, title: 'French', route: 'quiz/french' },
    { id: 15, title: 'Arabic', route: 'quiz/arabic' },
    { id: 16, title: 'Entrepreneurship / Commerce', route: 'quiz/entrepreneurship' },
    { id: 17, title: 'Music', route: 'quiz/music' },
    { id: 18, title: 'Literature in English', route: 'quiz/literature' },
  ];

  // 3. Function to handle subject press
  const handleSubjectPress = (subject: Subject) => {
    console.log(`Navigating to: ${subject.title}`);
    router.push(subject.route);
  };

  // 4. Render each subject button
  const renderSubjectButton = (subject: Subject) => (
    <TouchableOpacity
      key={subject.id}
      style={styles.subjectButton}
      onPress={() => handleSubjectPress(subject)}
      activeOpacity={0.8}
    >
      <Text style={styles.subjectButtonText} numberOfLines={2}>
        {subject.title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A90E2" />

      <View style={styles.content}>
        <Text style={styles.title}>Subjects</Text>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.subjectsContainer}
          showsVerticalScrollIndicator={false}
        >
          {subjects.map(renderSubjectButton)}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 30 },
  title: { fontSize: 32, fontWeight: '600', color: '#4A90E2', textAlign: 'center', marginBottom: 30, letterSpacing: 1 },
  scrollView: { flex: 1 },
  subjectsContainer: { paddingBottom: 30 },
  subjectButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 25,
    paddingVertical: 18,
    paddingHorizontal: 30,
    marginVertical: 6,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  subjectButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    letterSpacing: 0.5,
    lineHeight: 22,
  },
});

export default SubjectsScreen;

