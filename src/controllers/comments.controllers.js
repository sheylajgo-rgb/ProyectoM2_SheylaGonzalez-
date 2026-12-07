import { crearComentario,
         listarComentariosPorPost
        } from '../../services/comments.service.js';

export async function createComment(req, res, next) {
  const postId = Number(req.params.postId);
  const { author_id, content } = req.body ?? {};

  const idsValidos = [postId, author_id].every(
    (id) => Number.isInteger(id) && id > 0 && id <= 2147483647
  );

  if (!idsValidos || !/^\d+$/.test(req.params.postId)) {
    return res.status(400).json({ message: "El ID de la publicación o del autor no es válido" });
  }

  if (typeof content !== "string" || !content.trim()) {
    return res.status(400).json({ message: "El contenido es obligatorio" });
  }

  try {
    const comentario = await crearComentario({
      postId,
      author_id,
      content: content.trim(),
    });

    return res.status(201).json(comentario);
  } catch (error) {
    if (error.code === "23503") {
      return res.status(404).json({ message: "La publicación o el autor no existe" });
    }

    return next(error);
  }
};

export async function getCommentsByPost(req, res, next) {
  const { postId } = req.params;
  const id = Number(postId);

  if (!/^\d+$/.test(postId) || id < 1 || id > 2147483647) {
    return res.status(400).json({
      message: "El ID de la publicación no es válido",
    });
  }

  try {
    const comentarios = await listarComentariosPorPost(id);
    return res.json(comentarios);
  } catch (error) {
    return next(error);
  }
};