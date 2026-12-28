import PlaceholderScreen from '../../components/PlaceholderScreen';

export default function LessonListScreen({ navigation }) {
  return (
    <PlaceholderScreen
      title="LessonListScreen"
      actions={[
        { label: 'Open LessonScreen', onPress: () => navigation.navigate('Lesson') },
        { label: 'Open QuizScreen', onPress: () => navigation.navigate('Quiz') },
        { label: 'Back to DashboardScreen', onPress: () => navigation.getParent()?.navigate('Dashboard') },
      ]}
    />
  );
}
