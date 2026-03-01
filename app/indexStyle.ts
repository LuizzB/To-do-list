import { colors } from "@/constants/colors"
import { StyleSheet } from "react-native"

export const appStyle = StyleSheet.create({
	main: { margin: 20, gap: 10 },

	rowContainer: { display: "flex", flexDirection: "row", columnGap: 10, alignItems: "center" },

	checkImage: { width: 50, height: 50 },

	title: { fontSize: 30, fontFamily: "Calibri", fontWeight: 600, color: colors.primary },

	input: { height: 40, paddingHorizontal: 16, borderColor: "gray", borderWidth: 1, borderRadius: 20, flexGrow: 1 },

	saveButton: { width: 40, height: 40, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center" },

	textButton: { color: "white", fontSize: 20 },

	task: {
		borderRadius: 5,
		backgroundColor: "white",
		padding: 10,
		elevation: 3,
		shadowColor: "black",
		shadowOpacity: 0.1,
		shadowOffset: { width: 0, height: 2 }
	}
})
