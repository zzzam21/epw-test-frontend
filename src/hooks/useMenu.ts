import { useEffect, useState } from "react";
import { menuApi, type MenuOption } from "../api/menu";

export const useMenu = (idRol: number) => {
    const [menu, setMenu] = useState<MenuOption[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMenu();
    }, [idRol]);

    const loadMenu = async () => {
        try {
            const data = await menuApi.listByRole(idRol);
            setMenu(data);
        } catch (error) {
            console.error("Error cargando menú:", error);
        } finally {
            setLoading(false);
        }
    };

    return { menu, loading };
};