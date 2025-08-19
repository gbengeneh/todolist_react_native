import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import {SwipeRow} from 'react-native-swipe-list-view'
import React, { useState } from 'react'
import {Checkbox, Divider, Icon } from 'react-native-paper'

const TodoItem = ({ todo, remove, toggle}) => {
    const [checked, setChecked] = useState(false)

    const removeTodo = () => {
        remove(todo.id)
    };

    const toggleTodo = () => {
        setChecked(!checked)
        toggle(todo.id)
    };
  return (
      <SwipeRow rightOpenValue={-50}>
          <View style={styles.deleteView}>
                  <TouchableOpacity 
                  onPress={()=>
                    Alert.alert(
                        'Delete Task?',
                        `Are you sure you want to delete the task "${todo.text}"?`,
                        [
                            {
                                text: 'Cancel',
                                 style: 'cancel'
                            },
                            {
                                text: 'Ok', 
                                onPress: () => 
                                    removeTodo()
                            }
                        ],
                        {cancelable: false}
                    )
                  }>
                    <Text style={styles.deleteText}>
                        <Icon source='delete-outline' size={30} color='#ffffff' />
                    </Text>

                  </TouchableOpacity>
          </View>
          <View>
                <Checkbox.Item
                    label={todo.text}
                    status={todo.completed ? 'checked' : 'unchecked'}
                    onPress={toggleTodo}
                    style={{backgroundColor: 'white'}}
                    position="leading"
                    labelStyle={{textAlign: 'left', paddingLeft: 10}}
                    labelVariant="titleLarge"
                    color="#eb5e28"
                    uncheckedColor="#eb5e28"
                />
                <Divider horizontalInset />
            </View>
      </SwipeRow>
  )
}

export default TodoItem

const styles = StyleSheet.create({
    deleteView: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        flex: 1
    },
    deleteTouchable: {
        backgroundColor: '#eb5e28',
        height: '100%',
        justifyContent: 'center'
    },
    deleteText: {
        color: 'white',
        fontWeight: '700',
        textAlign: 'center',
        fontSize: 16,
        width: 50
    },
})
