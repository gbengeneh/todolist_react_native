import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TextInput } from 'react-native-paper';

const TodoForm = ({addTodo}) => {
    const [text, setText] = React.useState('')

    const handleSubmit = (e) => {
        if(text){
            e.preventDefault();
            addTodo(text);
            setText('');
        }
    };

  return (
    <View style={{paddingHorizontal: 20}}>
      <TextInput
        label="add task"
        value={text}
        mode='outlined'
        activeOutlineColor='#10a9f0'
        onChangeText={text => setText(text)}
        right={
            <TextInput.Icon
                name="pencil"
                onPress={handleSubmit}
                iconColor='#10a9f0'
            />}
            onSubmitEditing ={handleSubmit}
      />

    </View>
  )
}

export default TodoForm

const styles = StyleSheet.create({})