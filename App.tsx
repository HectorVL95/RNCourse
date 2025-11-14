import { Text, View, Button, FlatList, StatusBar, Pressable } from 'react-native';
import { useState } from 'react';
import './global.css';
import GoalInput from 'components/goal-input';
import GoalItem from 'components/goal-item';
import { SafeAreaView } from 'react-native-safe-area-context';

type goals_type = {
    text: string,
    id: string
  }

export default function App() {
  const [input_text, set_input_text] = useState('')
  const [goals, set_goals] = useState<goals_type[]>([])
  const [modal_visibility, set_modal_visibility] = useState(false)

  const handle_input = (text: string) => {
    set_input_text(text)
  }

  const handle_add_goal_btn = () => {
    set_goals(prev => [...prev, {text: input_text, id: Math.random().toString()}])
    set_modal_visibility(false)
  }

  const remove_goal = (item_id:string) => {
    set_goals(prev => prev.filter(item => item.id !== item_id) )
  }

  return (
    <SafeAreaView className='flex-1'>
      <StatusBar  backgroundColor={'#fff'}/>
      <View className="flex-1 items-start gap-4 items-center px-4 py-8">
        <Button  title='Add Task'
          onPress={() => {
            set_modal_visibility(!modal_visibility)
          }}
          
        />
        <GoalInput 
          input_text={input_text}  
          handle_input={handle_input}
          handle_add_goal_btn={handle_add_goal_btn}
          visible={modal_visibility}
          set_visible={set_modal_visibility}
        />
        {
          goals.length > 0 ? 
          <FlatList 
            className='w-full'
            contentContainerClassName='gap-4'
            data={goals}
            renderItem={(item_data,) => 
          <Pressable 
            onPress={() => {
              remove_goal(item_data.item.id)

            }}
          >
            <GoalItem item={item_data.item.text} />
          </Pressable>
            }
            keyExtractor={item => item.id}
            alwaysBounceVertical
          />
          : 
          <Text className='text-left text-white'>There are no goals.....</Text>
        }
      </View>
    </SafeAreaView>
  );
}
