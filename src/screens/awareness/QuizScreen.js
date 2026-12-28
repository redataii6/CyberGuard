import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function QuizScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="QuizScreen"
      description="Quiz content and scoring are not implemented."
      actions={[
        { label: 'Back to LessonScreen', onPress: () => navigation.navigate('Lesson') },
        { label: 'Back to LessonListScreen', onPress: () => navigation.navigate('LessonList') },
        { label: 'Go back', onPress: () => navigation.goBack() },
      ]}
    />
  );
}
