import pool from '../src/db/config.js';

export async function crearComentario({ postId, author_id, content }) {
  const { rows } = await pool.query(
    `INSERT INTO public.comments (post_id, author_id, content)
     VALUES ($1, $2, $3)
     RETURNING id, post_id, author_id, content, created_at`,
    [postId, author_id, content]
  );

  return rows[0];
};

export async function listarComentariosPorPost(postId) {
  const { rows } = await pool.query(
    `SELECT id, post_id, author_id, content, created_at
     FROM public.comments
     WHERE post_id = $1
     ORDER BY id`,
    [postId]
  );

  return rows;
};