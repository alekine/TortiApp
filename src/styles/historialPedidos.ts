import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({

    container: {
        padding: 20,
        paddingBottom: 40,
    },

    /* CARD PRINCIPAL */

    card: {
        backgroundColor: "#e0e0e0",
        borderRadius: 25,
        padding: 20,
        marginTop: 15,
    },

    cardTitulo: {
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },

    /* ITEM DE PEDIDO */

    pedidoItem: {
        backgroundColor: "#f5f5f5",
        borderRadius: 20,
        padding: 18,
        marginBottom: 18,
    },

    fecha: {
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 5,
        color: "#333",
    },

    tituloPedido: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
    },

    info: {
        fontSize: 15,
        marginBottom: 4,
        color: "#333",
    },

    /* ESTADO */

    estadoContainer: {
        alignItems: "flex-end",
        marginTop: 10,
    },

    estado: {
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 20,
        fontWeight: "bold",
        color: "#fff",
        textTransform: "capitalize",
    },

    estadoPendiente: {
        backgroundColor: "#f4a300",
    },

    estadoListo: {
        backgroundColor: "#67b26f",
    },

    estadoEnvio: {
        backgroundColor: "#5500f3",
    },

});