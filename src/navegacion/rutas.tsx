import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";
import { View, Text } from "react-native";

import AgregarPedido from "../views/agregarPedido";
import CrearCuenta from "../views/crearCuenta";
import Login from "../views/login";
import VistaAdminPedidos from "../views/vistaAdminPedidos";
import VistaSuperAdmin from "../views/VistaPrincipalSuperAdmin";
import vistaCuentasSuperAdmin from "../views/VistaCuentasSuperAdmin";
import vistaPedidosSuperAdmin from "../views/vistaPedidosSuperAdmin";


const Stack = createNativeStackNavigator();

export default function AppNavigator() {

    const { usuario, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text>Cargando...</Text>
            </View>
        );
    }

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>

            {!usuario ? (
                <>
                    <Stack.Screen name="Login" component={Login} />
                    <Stack.Screen name="CrearCuenta" component={CrearCuenta} />
                </>
            ) : usuario.rol === "usuario" ? (

                <Stack.Screen name="Pedidos" component={AgregarPedido} />

            ) : usuario.rol === "admin" ? (

                <Stack.Screen name="VistaAdminPedidos" component={VistaAdminPedidos} />

            ) : usuario.rol === "superadmin" ? (

                <>
                    <Stack.Screen name="VistaSuperAdmin" component={VistaSuperAdmin} />
                    <Stack.Screen name="VistaAdminPedidos" component={VistaAdminPedidos} />
                    <Stack.Screen name="vistaCuentasSuperAdmin" component={vistaCuentasSuperAdmin} />
                    <Stack.Screen name="vistaPedidosSuperAdmin" component={vistaPedidosSuperAdmin} />

                </>

            ) : (

                // fallback por seguridad
                <Stack.Screen name="Login" component={Login} />

            )}

        </Stack.Navigator>
    );
}