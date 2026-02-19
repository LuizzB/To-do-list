import { appStyle } from "@/app/indexStyle"
import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { Pressable, Text, View } from "react-native"

const Task = ({
	children,
	initialTaskState
}: {
	children: string
	initialTaskState: boolean
}) => {
	const [completed, setCompleted] = useState<boolean>(initialTaskState)

	return (
		<View style={appStyle.rowContainer}>
			<Pressable onPress={() => setCompleted(!completed)}>
				<Ionicons
					name="checkmark-circle"
					size={32}
					color={completed ? colors.primary : "gray"}
				/>
			</Pressable>
			<Text>{children}</Text>
		</View>
	)
}

export default Task
