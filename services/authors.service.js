import pool from '../src/db/config.js';


export async function listarAutores() {
  const { rows } = await pool.query(
    `SELECT id, name, email, bio, edad, created_at
     FROM public.users
     ORDER BY id`
  );

  return rows;
};

export async function buscarAuthorPorId(id) {
  const { rows } = await pool.query(
    `SELECT id, name, email, bio, edad, created_at
     FROM public.users
     WHERE id = $1`,
    [id]
  );

  return rows[0];
};

export async function crearAutor({ name, email, bio, edad }) {
  const { rows } = await pool.query(
    `INSERT INTO public.users (name, email, bio, edad)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, bio, edad, created_at`,
    [name, email, bio, edad]
  );

  return rows[0];
};

export async function actualizarAutor(id, { name, email, bio, edad }) {
  const { rows } = await pool.query(
    `UPDATE public.users
     SET name = $1, email = $2, bio = $3, edad = $4
     WHERE id = $5
     RETURNING id, name, email, bio, edad, created_at`,
    [name, email, bio, edad, id]
  );

  return rows[0];
};

export async function eliminarAutor(id) {
  const { rowCount } = await pool.query(
    "DELETE FROM public.users WHERE id = $1",
    [id]
  );

  return rowCount;
};