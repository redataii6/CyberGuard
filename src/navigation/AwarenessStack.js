import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LessonListScreen from '../screens/awareness/LessonListScreen';
import LessonScreen from '../screens/awareness/LessonScreen';
import QuizScreen from '../screens/awareness/QuizScreen';

const Stack = createNativeStackNavigator();

export default function AwarenessStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="LessonList" component={LessonListScreen} options={{ title: 'Lessons' }} />
      <Stack.Screen name="Lesson" component={LessonScreen} options={{ title: 'Lesson' }} />
      <Stack.Screen name="Quiz" component={QuizScreen} options={{ title: 'Quiz' }} />
    </Stack.Navigator>
  );
}
