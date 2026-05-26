import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0AAF28",
        alignItems: "center",
        paddingTop: 50,
    },

    logoContainer: {
        flexDirection: "row",
        gap: 15,
        marginBottom: 10,
    },

    logo: {
        width: 60,
        height: 60,
        resizeMode: "contain",
    },

    title: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 10,
    },

    subtitle: {
        color: "#fff",
        fontSize: 14,
        marginBottom: 20,
    },

    card: {
        backgroundColor: "#fff",
        width: "85%",
        borderRadius: 25,
        padding: 25,
        marginTop: 20,
    },

    welcome: {
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },

    label: {
        fontSize: 14,
        marginTop: 10,
        marginBottom: 5,
        color: "#333",
    },

    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 10,
    },

    button: {
        backgroundColor: "#2E7D32",
        borderRadius: 30,
        paddingVertical: 12,
        marginTop: 25,
        alignItems: "center",
    },

    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },

    registerText: {
        textAlign: "center",
        marginTop: 15,
        fontSize: 14,
    },

    registerLink: {
        color: "#2E7D32",
        fontWeight: "bold",
    },
});
