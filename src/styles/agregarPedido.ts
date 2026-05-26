import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    container: {
        padding: 20,
        paddingBottom: 40
    },

    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 15,
        color: "#fff"
    },

    card: {
        backgroundColor: "#e0e0e0",
        padding: 18,
        borderRadius: 20,
        marginBottom: 18
    },

    label: {
        fontWeight: "bold",
        marginBottom: 12,
        fontSize: 15
    },

    counter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 25,
        paddingVertical: 10,
        paddingHorizontal: 15
    },

    counterBtn: {
        fontSize: 22,
        fontWeight: "bold",
        width: 40,
        textAlign: "center"
    },

    kilos: {
        fontSize: 20,
        fontWeight: "bold"
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between"
    },

    optionVertical: {
        backgroundColor: "#d9d9d9",
        borderRadius: 25,
        paddingVertical: 14,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10
    },

    optionRow: {
        flex: 1,
        backgroundColor: "#d9d9d9",
        borderRadius: 25,
        paddingVertical: 14,
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: 5
    },

    active: {
        backgroundColor: "#ffd700"
    },

    optionText: {
        fontWeight: "600"
    },

    input: {
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 12,
        marginTop: 10
    },

    timeBtn: {
        backgroundColor: "#fff",
        paddingVertical: 14,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center"
    },

    sendBtn: {
        backgroundColor: "#ff9800",
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 25
    },

    sendText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16
    },

    topButtonsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 20
    },

    btnRealizar: {
        flex: 1,
        backgroundColor: "#2e7d32",
        paddingVertical: 14,
        borderRadius: 30,
        alignItems: "center",
        marginRight: 8
    },

    btnHistorial: {
        flex: 1,
        backgroundColor: "#2e7d32",
        paddingVertical: 14,
        borderRadius: 30,
        alignItems: "center",
        marginLeft: 8
    },

    btnText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 14
    },

    activeTab: {
        backgroundColor: "#ffd700"
    },
    activeTopButton: {
        backgroundColor: "#ffd700",
    }

});