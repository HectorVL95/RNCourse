import { View, Text, Button } from 'react-native';

type GoalItemType = {
  item: string
}



const GoalItem: React.FC<GoalItemType> = ({ item }) => {
  return (
  <View className="rounded-lg p-2 bg-blue-500">
    <Button
      title='Add Goal'
      color='#ff91f9'
    />
    <Text className="text-white">
      {item}
    </Text>
  </View>
  );
}

export default GoalItem;