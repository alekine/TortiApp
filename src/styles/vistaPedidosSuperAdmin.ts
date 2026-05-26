import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    container: {
        padding: 20
    },

    card: {
        backgroundColor: "#d9d9d9",
        padding: 20,
        borderRadius: 30
    },

    filtros: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10
    },

    btnFiltro: {
        padding: 10,
        borderRadius: 10,
        backgroundColor: "#ccc"
    },

    activo: {
        backgroundColor: "#ffd600"
    },

    acciones: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10
    },

    btnSelectAll: {
        backgroundColor: "#8bc48a",
        padding: 10,
        borderRadius: 10
    },

    btnDelete: {
        backgroundColor: "#e53935",
        padding: 10,
        borderRadius: 10
    },

    titulo: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10
    },

    pedidoCard: {
        backgroundColor: "#eee",
        padding: 15,
        borderRadius: 15,
        marginTop: 10
    },

    seleccionado: {
        backgroundColor: "#c5e1a5"
    },

    kilos: {
        fontWeight: "bold",
        fontSize: 16
    },

    info: {
        marginTop: 4
    },

    checkbox: {
        width: 22,
        height: 22,
        borderWidth: 2,
        borderColor: "#333",
        marginBottom: 5,
        justifyContent: "center",
        alignItems: "center"
    },

    checkboxActivo: {
        backgroundColor: "#4caf50",
        borderColor: "#4caf50"
    },

    check: {
        color: "#fff",
        fontWeight: "bold"
    },

    btnMapa: {
        marginTop: 8,
        backgroundColor: "#3c9a3c",
        padding: 6,
        borderRadius: 10,
        alignSelf: "flex-start"
    },

    txtMapa: {
        color: "#fff"
    }

});