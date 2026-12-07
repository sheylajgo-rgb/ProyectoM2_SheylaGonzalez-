import { expect, test } from "vitest";
import { validarAutor } from "../validaciones/validarAutor";

test("validarAutor rechaza un nombre vacío",()=>{
    const mensaje= validarAutor({
        name: "",
        email: "autora@example.com",
        edad:28,
    });
    expect(mensaje).toBe("El nombre es obligatorio");
});

test("validarAutor acepta datos válidos",()=>{
    const mensaje= validarAutor({
        name: "Camila Torres",
        email: "camila@example.com",
        edad:28,
    });
    expect(mensaje).toBeNull();
});

test("validarAutor rechaza un correo sin arroba ",()=>{
    const mensaje= validarAutor({
        name: "Camila Torres",
        email: "camila.example.com",
        edad:28,
    });
    expect(mensaje).toBe("El correo no es válido");
});

test("validarAutor rechaza una edad menor de 18",()=>{
    const mensaje= validarAutor({
        name: "Camila Torres",
        email: "camila@example.com",
        edad: 17,
    });
    expect(mensaje).toBe("La edad debe ser un entero entre 18 y 100");
});
