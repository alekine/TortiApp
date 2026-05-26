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

    /* FILTROS */

    filtros: {
        flexDirection: "row",
        flexWrap: "nowrap",
        justifyContent: "space-between",
        marginBottom: 20
    },
    btnFiltro: {
        paddingVertical: 8,
        paddingHorizontal: 5,
        borderRadius: 12
    },

    todos: { backgroundColor: "#6f8dd8" },
    listos: { backgroundColor: "#9ccc8a" },
    pendientes: { backgroundColor: "#f2c14e" },
    envio: { backgroundColor: "#8f7bd8" },

    tituloRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10
    },

    titulo: {
        fontSize: 20,
        fontWeight: "bold"
    },

    btnOrden: {
        backgroundColor: "#eee",
        padding: 8,
        borderRadius: 10
    },

    pedidoCard: {
        backgroundColor: "#eee",
        borderRadius: 20,
        padding: 16,
        marginTop: 12
    },

    rowTop: {
        flexDirection: "row",
        justifyContent: "space-between"
    },

    kilos: {
        fontSize: 16,
        fontWeight: "bold"
    },

    menu: {
        fontSize: 22
    },

    info: {
        marginTop: 6
    },

    rowBottom: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10
    },

    estado: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        color: "#fff"
    },

    estadoPendiente: {
        backgroundColor: "#f5b328"
    },

    estadoListo: {
        backgroundColor: "#6db36d"
    },

    estadoEnvio: {
        backgroundColor: "#7b6fd8"
    },

    btnMapa: {
        backgroundColor: "#3c9a3c",
        paddingHorizontal: 16,
        paddingVertical: 7,
        borderRadius: 20
    },

    txtMapa: {
        color: "#fff"
    },

    menuOpciones: {
        position: "absolute",
        right: 10,
        top: 30,
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 8,
        elevation: 6
    },

    menuItem: {
        paddingVertical: 8
    }

})