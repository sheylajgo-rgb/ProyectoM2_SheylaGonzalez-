import "dotenv/config";
import { afterEach, beforeEach, expect, test } from "vitest";
import request from "supertest";
import app from "../app.js";
import pool from "../db/config.js";

const datosComentario = {
  author_id: 1,
  content: "Comentario de prueba",
};

let postId;

beforeEach(async () => {
  const respuesta = await request(app)
    .post("/posts")
    .send({
      author_id: 1,
      title: "Publicación de prueba",
      content: "Contenido de prueba",
    })
    .expect(201);

  postId = respuesta.body.id;
});

afterEach(async () => {
  if (postId !== undefined) {
    await pool.query("DELETE FROM public.posts WHERE id = $1", [postId]);
    postId = undefined;
  }
});

test("POST crea un comentario y devuelve 201", async () => {
  const respuesta = await request(app)
    .post(`/posts/${postId}/comments`)
    .send(datosComentario)
    .expect(201);

  expect(respuesta.body).toMatchObject({
    ...datosComentario,
    post_id: postId,
  });
});

test("GET devuelve los comentarios de la publicación", async () => {
  const ruta = `/posts/${postId}/comments`;
  const creado = await request(app).post(ruta).send(datosComentario).expect(201);

  const listado = await request(app).get(ruta).expect(200);

  expect(listado.body).toContainEqual(creado.body);
});

test("al borrar una publicación, PostgreSQL elimina su comentario", async () => {
  const creado = await request(app)
    .post(`/posts/${postId}/comments`)
    .send(datosComentario)
    .expect(201);

  await request(app).delete(`/posts/${postId}`).expect(204);

  const { rows } = await pool.query(
    "SELECT id FROM public.comments WHERE id = $1",
    [creado.body.id]
  );

  expect(rows).toEqual([]);
});