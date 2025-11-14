import { View, TextInput, Button, Modal } from 'react-native';
import { SetStateAction } from 'react';

type GoalInputType = {
  input_text: string
  handle_input: (text: string) => void,
  handle_add_goal_btn: () => void
  visible: boolean
}

const GoalInput: React.FC<GoalInputType> = ({ input_text, handle_input, handle_add_goal_btn, visible }) => {
  return (
  <Modal visible={visible} animationType='fade' className="w-full bg-[#9e91ff] flex-row items-center gap-4 border-b py-12">
    <TextInput 
      placeholder="Your course goal"
      className="border b-gray-500 p-4 w-[75%]"
      value={input_text}
      onChangeText={handle_input}
    />
    <Button 
      title='Add goal'
      onPress={handle_add_goal_btn}
      color='#ff91f9'
    />
  </Modal>
  );
}

export default GoalInput;