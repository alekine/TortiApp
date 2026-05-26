import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: "#0db02b",
        paddingBottom: 40,
    },

    header: {
        backgroundColor: "#1f5d2e",
        paddingTop: 50,
        paddingBottom: 15,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
    },

    back: {
        fontSize: 24,
        color: "#f5c86a",
        marginRight: 20,
    },

    headerTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },

    titleContainer: {
        marginTop: 30,
        alignItems: "center",
    },

    title: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "bold",
    },

    subtitle: {
        color: "#d9f7df",
        fontSize: 13,
        marginTop: 5,
    },

    card: {
        backgroundColor: "#e5e5e5",
        marginTop: 30,
        marginHorizontal: 20,
        borderRadius: 25,
        padding: 20,
    },

    label: {
        fontWeight: "bold",
        marginTop: 15,
        marginBottom: 5,
        fontSize: 15,
    },

    input: {
        backgroundColor: "#d1d1d1",
        borderRadius: 8,
        padding: 10,
    },

    button: {
        backgroundColor: "#2c7a3f",
        marginTop: 30,
        paddingVertical: 15,
        borderRadius: 15,
        alignItems: "center",
    },

    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },
});
