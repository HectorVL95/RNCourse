import MaterialIcons from '@react-native-vector-icons/material-icons';
import { View, TextInput, Button, Modal } from 'react-native';
import { SetStateAction } from 'react';

type GoalInputType = {
  input_text: string
  handle_input: (text: string) => void,
  handle_add_goal_btn: () => void
  visible: boolean
  set_visible: () => (voolean)
}


const GoalInput: React.FC<GoalInputType> = ({ input_text, handle_input, handle_add_goal_btn, visible, set_visible }) => {

  const handle_cancel_button = () => {
    set_visible(false)
  }

  return (
  <Modal visible={visible} animationType='slide'>
    <View className='w-full h-full bg-[#9e91ff] justify-center items-center  gap-8 px-4 py-8'>
      <MaterialIcons name="task" color={'#fff'} size={80}/>
      <TextInput 
        placeholder="Your course goal"
        className="border bg-gray-500 p-4 w-full rounded-lg "
        value={input_text}
        onChangeText={handle_input}
      />
      <View className="flex-row gap-4">
        <Button
          title='Cancel'
          onPress={handle_cancel_button}
          color='#ff91f9'
        />
        <Button
          title='Add goal'
          onPress={handle_add_goal_btn}
          color='#ff91f9'
        />
      </View>
    </View>
  </Modal>
  );
}

export default GoalInput;