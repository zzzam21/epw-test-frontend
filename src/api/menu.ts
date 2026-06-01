import { http } from "./http";

export type MenuOption = {
    id: number;
    nombre: string;
    ruta: string;
};

export const menuApi = {
    listByRole: (idRol: number) =>
        http<MenuOption[]>(`/menu/${idRol}`)
};