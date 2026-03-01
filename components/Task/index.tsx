import { appStyle } from "@/app/indexStyle"
import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { Animated, Pressable, Text } from "react-native"
import { Directions, Gesture, GestureDetector } from "react-native-gesture-handler"

const Task = ({ tasks, deleteTask, children }: { deleteTask: () => void; tasks: boolean; children: string }) => {
	const [completed, setCompleted] = useState<boolean>(tasks)
	const swipe = new Animated.Value(0)

	const flingGesture = Gesture.Fling()
		.direction(Directions.RIGHT)
		.onStart(() => Animated.timing(swipe, { toValue: 500, duration: 300, useNativeDriver: true }).start(() => deleteTask))
		.runOnJS(true)

	return (
		<GestureDetector gesture={flingGesture}>
			<Animated.View style={[appStyle.rowContainer, appStyle.task, { transform: [{ translateX: swipe }] }]}>
				<Pressable onPress={() => setCompleted(!completed)}>
					<Ionicons name="checkmark-circle" size={32} color={completed ? colors.primary : "gray"} />
				</Pressable>
				<Text onPress={deleteTask}>{children}</Text>
			</Animated.View>
		</GestureDetector>
	)
}

export default Task
