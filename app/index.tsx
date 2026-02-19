import Task from "@/components/Task"
import { colors } from "@/constants/colors"
import { useState } from "react"
import { FlatList, Image, Pressable, Text, TextInput, View } from "react-native"
import check from "../assets/images/check.png"
import { appStyle } from "./indexStyle"

const defaultTasks = [
	{ id: 1, completed: true, text: "Fazer café" },
	{ id: 2, completed: false, text: "Estudar React Native" },
	{ id: 3, completed: false, text: "Academia" }
]

const App = () => {
	const [toDoItem, setToDoItem] = useState<string>("")
	const [tasks, setTasks] =
		useState<{ id: number; completed: boolean; text: string }[]>(defaultTasks)

	const addNewTask = () => {
		const newTask = {
			id: defaultTasks.length + 1,
			completed: false,
			text: toDoItem
		}

		setTasks([...defaultTasks, newTask])
		setToDoItem("")
	}

	return (
		<View style={appStyle.main}>
			<View style={[appStyle.rowContainer, { justifyContent: "center" }]}>
				<Image source={check} style={appStyle.checkImage} />
				<Text style={appStyle.title}>To Do List</Text>
			</View>
			<View style={appStyle.rowContainer}>
				<TextInput
					value={toDoItem}
					style={appStyle.input}
					onChangeText={setToDoItem}
				/>
				<Pressable
					style={({ pressed }) => [
						{ backgroundColor: pressed ? "blue" : colors.primary },
						appStyle.saveButton
					]}
					onPress={() => addNewTask()}
				>
					<Text style={appStyle.textButton}>+</Text>
				</Pressable>
			</View>
			<FlatList
				data={tasks}
				renderItem={({ item }) => (
					<Task initialTaskState={item.completed}>{item.text}</Task>
				)}
			/>
		</View>
	)
}

export default App
