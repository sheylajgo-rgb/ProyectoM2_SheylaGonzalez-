import "dotenv/config";
import { expect, test } from "vitest";
import request from "supertest";
import app from "../app.js";
import {randomUUID} from "node:crypto";
import pool from "../db/config.js";

test("GET /authors devuelve 200 y una lista", async () => {
    const respuesta = await request(app).get("/authors");

    expect(respuesta.status).toBe(200);
    expect(Array.isArray(respuesta.body)).toBe(true);
});

test("GET /authors/:id devuelve 200 y un autor específico", async () => {
    const respuesta = await request(app).get("/authors/1");
    expect(respuesta.status).toBe(200);
});

test("GET /authors/:id devuelve 404 si autor no existe", async () => {
    const respuesta = await request(app).get("/authors/99999");
    expect(respuesta.status).toBe(404);
    expect(respuesta.body.message).toBe("Autor no encontrado");
});

test("GET /authors/:id devuelve 400 si el ID no es válido", async () => {
    const respuesta = await request(app).get("/authors/abc");
    expect(respuesta.status).toBe(400);
});
 
test("POST /authors devuelve 201 y crea un usuario", async () => {
    const email = `autor-test-${randomUUID()}@example.com`;

    try {
        const respuesta = await request(app)
            .post("/authors")
            .send({ name: "Autora de prueba", email, edad: 28 });

        expect(respuesta.status).toBe(201);
        expect(respuesta.body.id).toBeGreaterThan(0);
        expect(respuesta.body.email).toBe(email);
    } finally {
        await pool.query("DELETE FROM public.users WHERE email = $1", [email]);
    }
});

test("POST /authors devuelve 400 si el nombre está vacío", async () => {
    const respuesta = await request(app)
        .post("/authors")
        .send({ name: "", email: "validacion.nombre@example.com", edad: 28 });

    expect(respuesta.status).toBe(400);
    expect(respuesta.body.message).toBe("El nombre es obligatorio");
});

test("POST /authors devuelve 400 si el correo ya existe", async () => {
    const respuesta = await request(app)
        .post("/authors")
        .send({
            name: "Autora de prueba",
            email: "autora.manual@example.com",
            edad: 28,
        });

    expect(respuesta.status).toBe(400);
    expect(respuesta.body.message).toBe("El correo ya existe");
});

test.each([
    ["vacío", ""],
    ["sin arroba", "correo-sin-arroba"],
])("POST /authors devuelve 400 con un correo %s", async (_caso, email) => {
    const respuesta = await request(app)
        .post("/authors")
        .send({ name: "Autora de prueba", email, edad: 28 });

    expect(respuesta.status).toBe(400);
    expect(respuesta.body.message).toBe("El correo no es válido");
});

test("PUT /authors/:id devuelve 200 y guarda el nombre nuevo", async () => {
    const email = `autor-test-put-${randomUUID()}@example.com`;
    const name = "Autora actualizada";

    try {
        const creado = await request(app)
            .post("/authors")
            .send({ name: "Autora de prueba", email, edad: 28 })
            .expect(201);

        const ruta = `/authors/${creado.body.id}`;

        await request(app)
            .put(ruta)
            .send({ name, email, edad: 28 })
            .expect(200);

        const consulta = await request(app).get(ruta).expect(200);
        expect(consulta.body.name).toBe(name);
    } finally {
        await pool.query("DELETE FROM public.users WHERE email = $1", [email]);
    }
});

test("DELETE /authors/:id devuelve 204 y elimina al autor", async () => {
    const email = `autor-test-delete-${randomUUID()}@example.com`;

    try {
        const creado = await request(app)
            .post("/authors")
            .send({ name: "Autora temporal", email, edad: 28 })
            .expect(201);

        const ruta = `/authors/${creado.body.id}`;

        await request(app).delete(ruta).expect(204);
        await request(app).get(ruta).expect(404);
    } finally {
        await pool.query("DELETE FROM public.users WHERE email = $1", [email]);
    }
});
    


