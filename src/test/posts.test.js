import "dotenv/config";
import { expect, test } from "vitest";
import request from "supertest";
import app from "../app.js";
import pool from "../db/config.js";

test("GET /posts devuelve 200 y una lista", async () => {
  const respuesta = await request(app).get("/posts");

  expect(respuesta.status).toBe(200);
  expect(Array.isArray(respuesta.body)).toBe(true);
});

test("GET /posts/:id devuelve 200 y la publicación solicitada", async () => {
  const respuesta = await request(app).get("/posts/1");

  expect(respuesta.status).toBe(200);
  expect(respuesta.body.id).toBe(1);
});

test("GET /posts/:id devuelve 400 si el ID no es válido", async () => {
  const respuesta = await request(app).get("/posts/abc");

  expect(respuesta.status).toBe(400);
  expect(respuesta.body.message).toBe("El ID no es válido");
});

test("GET /posts/:id devuelve 404 si la publicación no existe", async () => {
  const respuesta = await request(app).get("/posts/99999");

  expect(respuesta.status).toBe(404);
  expect(respuesta.body.message).toBe("Publicación no encontrada");
});

test("POST /posts devuelve 201 y guarda un borrador", async () => {
  const respuesta = await request(app).post("/posts").send({
    author_id: 1,
    title: "Publicación de prueba automática",
    content: "Contenido de prueba",
  });
  const { id } = respuesta.body;

  try {
    expect(respuesta.status).toBe(201);
    expect(respuesta.body.published).toBe(false);

    const consulta = await request(app).get(`/posts/${id}`).expect(200);
    expect(consulta.body.title).toBe("Publicación de prueba automática");
    expect(consulta.body.author_id).toBe(1);
  } finally {
    if (respuesta.status === 201 && Number.isInteger(id)) {
      await pool.query("DELETE FROM public.posts WHERE id = $1", [id]);
    }
  }
});

test("PUT /posts/:id devuelve 200 y guarda el título nuevo", async () => {
  const creada = await request(app)
    .post("/posts")
    .send({ author_id: 1, title: "Título original", content: "Contenido de prueba" })
    .expect(201);

  const id = creada.body.id;
  const ruta = `/posts/${id}`;

  try {
    await request(app)
      .put(ruta)
      .send({ title: "Título nuevo", content: "Contenido de prueba", published: false })
      .expect(200);

    const consulta = await request(app).get(ruta).expect(200);
    expect(consulta.body.title).toBe("Título nuevo");
  } finally {
    await pool.query("DELETE FROM public.posts WHERE id = $1", [id]);
  }
});

test("DELETE /posts/:id devuelve 204 y elimina la publicación", async () => {
  const creada = await request(app)
    .post("/posts")
    .send({ author_id: 1, title: "Borrador de prueba", content: "Contenido de prueba" })
    .expect(201);

  const id = creada.body.id;
  const ruta = `/posts/${id}`;

  try {
    await request(app).delete(ruta).expect(204);
    await request(app).get(ruta).expect(404);
  } finally {
    await pool.query("DELETE FROM public.posts WHERE id = $1", [id]);
  }
});

test("GET /posts incluye el nombre del autor correcto", async () => {
  const respuesta = await request(app).get("/posts").expect(200);
  const post = respuesta.body.find((post) => post.id === 1);

  expect(post).toBeDefined();

  const autor = await request(app).get(`/authors/${post.author_id}`).expect(200);
  expect(post.author_name).toBe(autor.body.name);
});