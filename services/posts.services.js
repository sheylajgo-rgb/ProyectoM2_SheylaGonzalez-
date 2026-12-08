import pool from "../src/db/config.js";

export async function listarPublicaciones() {
 const { rows } = await pool.query(`
            SELECT p.id, p.author_id, p.title, p.content, p.published, p.created_at,
            u.name AS author_name
            FROM public.posts AS p
            JOIN public.users AS u ON p.author_id= u.id
            ORDER BY p.id`);
        return rows;
};

export async function listarPublicacionesPorAutor(authorId) {
  const { rows } = await pool.query(
    `SELECT p.id, p.author_id, p.title, p.content, p.published, p.created_at,
            u.name AS author_name, u.bio AS author_bio
     FROM public.posts AS p
     JOIN public.users AS u ON p.author_id = u.id
     WHERE p.author_id = $1
     ORDER BY p.id`,
    [authorId]
  );

  return rows;
};

export async function buscarPublicaciónPorId(id) {
  const { rows } = await pool.query(
    `SELECT id, author_id, title, content, published, created_at
     FROM public.posts
     WHERE id = $1`,
    [id]
  );

  return rows[0];
};

export async function crearPublicación({ author_id, title, content, published }) {
  const { rows } = await pool.query(
    `INSERT INTO public.posts (author_id, title, content, published)
     VALUES ($1, $2, $3, $4)
     RETURNING id, author_id, title, content, published, created_at`,
    [author_id, title, content, published]
  );

  return rows[0];
};

export async function actualizarPublicación(id, { title, content, published }) {
  const { rows } = await pool.query(
    `UPDATE public.posts
     SET title = $1, content = $2, published = $3
     WHERE id = $4
     RETURNING id, author_id, title, content, published, created_at`,
    [title, content, published, id]
  );

  return rows[0];
};

export async function eliminarPublicacion(id) {
  const { rowCount } = await pool.query(
    "DELETE FROM public.posts WHERE id = $1",
    [id]
  );

  return rowCount;
};