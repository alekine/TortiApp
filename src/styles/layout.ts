import { StyleSheet } from "react-native";

export default StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#16b320"
    },

    header: {
        backgroundColor: "#2e7d32",
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        // 🔥 IMPORTANTE
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        overflow: "hidden"
    },

    left: {
        flexDirection: "row",
        alignItems: "center"
    },

    logo: {
        width: 45,
        height: 45,
        marginRight: 10
    },

    maseca: {
        width: 55,
        height: 55
    },

    title: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#ffd700"
    },

    subtitle: {
        fontSize: 12,
        color: "#fff"
    },

    right: {
        alignItems: "center"
    },

    rol: {
        color: "#fff",
        fontSize: 12,
        marginBottom: 6
    },

    logoutBtn: {
        backgroundColor: "#ff5252",
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20
    },

    logoutText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 12
    },

    content: {
        flex: 1,
        paddingTop: 15
    }

});