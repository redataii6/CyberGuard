import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function LessonScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="LessonScreen"
      description="Lesson content is not implemented."
      actions={[
        { label: 'Open QuizScreen', onPress: () => navigation.navigate('Quiz') },
        { label: 'Back to LessonListScreen', onPress: () => navigation.navigate('LessonList') },
        { label: 'Go back', onPress: () => navigation.goBack() },
      ]}
    />
  );
}
