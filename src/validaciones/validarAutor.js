
export function validarAutor({ name, email, edad }) {
    if (typeof name !== "string" || !name.trim()) {
        return "El nombre es obligatorio";
    }

    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "El correo no es válido";
    }

    if (edad != null && (!Number.isInteger(edad) || edad < 18 || edad > 100)) {
        return "La edad debe ser un entero entre 18 y 100";
    }

    return null;
};
