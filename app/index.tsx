import Task from "@/components/Task"
import { colors } from "@/constants/colors"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"
import { FlatList, Image, Pressable, Text, TextInput, View } from "react-native"
import check from "../assets/images/check.png"
import { appStyle } from "./indexStyle"

const App = () => {
	const [toDoItem, setToDoItem] = useState<string>("")
	const [tasks, setTasks] = useState<{ id: number; completed: boolean; text: string }[]>([])

	const addNewTask = () => {
		const newTask = {
			id: tasks.length + 1,
			completed: false,
			text: toDoItem
		}

		setTasks([...tasks, newTask])
		setToDoItem("")
	}

	useEffect(() => {
		const getTaskStore = async () => {
			try {
				const jsonValue = await AsyncStorage.getItem("task")
				jsonValue !== null && setTasks(JSON.parse(jsonValue))
			} catch (e) {
				console.log(e)
			}
		}

		getTaskStore()
	}, [])

	useEffect(() => {
		const setTaskStore = async () => {
			try {
				const jsonValue = JSON.stringify(tasks)
				await AsyncStorage.setItem("task", jsonValue)
			} catch (e) {
				console.log(e)
			}
		}

		setTaskStore()
	}, [tasks])

	return (
		<View style={appStyle.main}>
			<View style={[appStyle.rowContainer, { justifyContent: "center" }]}>
				<Image source={check} style={appStyle.checkImage} />
				<Text style={appStyle.title}>To Do List</Text>
			</View>
			<View style={appStyle.rowContainer}>
				<TextInput value={toDoItem} style={appStyle.input} onChangeText={setToDoItem} />
				<Pressable style={({ pressed }) => [{ backgroundColor: pressed ? "blue" : colors.primary }, appStyle.saveButton]} onPress={() => addNewTask()}>
					<Text style={appStyle.textButton}>+</Text>
				</Pressable>
			</View>
			<FlatList
				data={tasks}
				renderItem={({ item }) => (
					<View style={{ marginBottom: 5 }}>
						<Task tasks={item.completed} deleteTask={() => setTasks(tasks.filter((task) => task.id !== item.id))}>
							{item.text}
						</Task>
					</View>
				)}
			/>
		</View>
	)
}

export default App
