import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    container: {
        padding: 20
    },

    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 20
    },

    card: {
        backgroundColor: "#e5e5e5",
        padding: 15,
        borderRadius: 20,
        marginBottom: 15
    },

    infoContainer: {
        marginBottom: 10
    },

    nombre: {
        fontWeight: "bold",
        fontSize: 16
    },

    buttons: {
        flexDirection: "row",
        justifyContent: "space-between"
    },

    btnPassword: {
        backgroundColor: "#ffd600",
        padding: 8,
        borderRadius: 10
    },

    btnDelete: {
        backgroundColor: "#e53935",
        padding: 8,
        borderRadius: 10
    },

    btnText: {
        color: "#fff",
        fontWeight: "bold"
    },

    passwordBox: {
        marginTop: 10,
        backgroundColor: "#fff",
        padding: 10,
        borderRadius: 10
    },

    input: {
        backgroundColor: "#f1f1f1",
        padding: 8,
        borderRadius: 8,
        marginBottom: 8
    },

    btnConfirm: {
        backgroundColor: "#4caf50",
        padding: 10,
        borderRadius: 10,
        alignItems: "center"
    }

});