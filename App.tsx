import { Text, View, Button, TextInput, ScrollView } from 'react-native';
import { useState } from 'react';
import './global.css';
import { event } from 'react-native/types_generated/Libraries/Animated/AnimatedExports';


export default function App() {
  const [input_text, set_input_text] = useState('')
  const [goals, set_goals] = useState<string[]>([])

  const handle_input = (text: event) => {
    set_input_text(text)
  }

  const handle_add_goal_btn = () => {
    set_goals(prev => [...prev, input_text])
    // set_input_text('') 
  }

  return (
    <View className="flex-1 items-start gap-4 items-center px-4">
      <View className="w-full flex-row items-center gap-4 border-b py-12">
        <TextInput 
          placeholder="Your course goal"
          className="border b-gray-500 p-4 w-[75%]"
          value={input_text}
          onChangeText={handle_input}
        />
        <Button 
          title='Add goal'
          onPress={handle_add_goal_btn}
        />
      </View>
      <ScrollView 
      alwaysBounceVertical={false}
      className="w-full"
      contentContainerClassName="gap-4">
        {goals.length > 0 ? (
          goals.map(goal => 
            <View key={goal} className="rounded-lg p-2 bg-blue-500">
              <Text className="text-white">
                {goal}
              </Text>
            </View>
          )
        ) : (<Text className='text-left'>...List of goals</Text>)}
      </ScrollView>
    </View>
  );
}
