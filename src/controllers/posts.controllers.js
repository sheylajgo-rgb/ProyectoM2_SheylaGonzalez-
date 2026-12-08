import pool from '../db/config.js';
import { listarPublicaciones,
        listarPublicacionesPorAutor, 
        buscarPublicaciónPorId,
        crearPublicación,
        actualizarPublicación,
        eliminarPublicacion
       } from '../../services/posts.services.js';


export const getAllPosts = async (req, res) => {
    try {
        const publicaciones = await listarPublicaciones();
        res.json(publicaciones)
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export async function getPostsByAuthor(req, res, next) {
  const { authorId } = req.params;
  const id = Number(authorId);

  if (!/^\d+$/.test(authorId) || id < 1 || id > 2147483647) {
    return res.status(400).json({ message: "El ID del autor no es válido" });
  }

  try {
    const publicaciones = await listarPublicacionesPorAutor(id);
    return res.status(200).json(publicaciones);
  } catch (error) {
    return next(error);
  }
};

export async function getPostById(req, res, next) {
  const { id } = req.params;

  if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
    return res.status(400).json({ message: "El ID no es válido" });
  }

  try {
    const post= await buscarPublicaciónPorId(id);

    if (!post) {
      return res.status(404).json({ message: "Publicación no encontrada" });
    }

    return res.json(post);
  } catch (error) {
    return next(error);
  }
};

export async function createPost(req, res, next) {
  const { author_id, title, content, published = false } = req.body ?? {};

  if (!Number.isInteger(author_id) || author_id < 1 || author_id > 2147483647)
    return res.status(400).json({ message: "El ID del autor no es válido" });

  if (typeof title !== "string" || !title.trim() ||
      typeof content !== "string" || !content.trim())
    return res.status(400).json({ message: "El título y el contenido son obligatorios" });

  if (typeof published !== "boolean")
    return res.status(400).json({ message: "published debe ser true o false" });

  try {
    const post= await crearPublicación({
      author_id,
      title: title.trim(),
      content: content.trim(),
      published
    });
    return res.status(201).json(post);
  } catch (error) {
    if (error.code === "23503")
      return res.status(404).json({ message: "Autor no encontrado" });

    return next(error);
  }
};

export async function updatePost(req, res, next) {
    const id = Number(req.params.id);
    const { title, content, published } = req.body ?? {};

    if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return res.status(400).json({ message: "El ID debe ser un entero positivo válido" });
    }

    if (
    typeof title !== "string" || !title.trim() ||
    typeof content !== "string" || !content.trim()
    ) {
        return res.status(400).json({message:"El título y el contenido son obligatorios"});
    }
    if(typeof published !== "boolean"){
        return res.status(400).json({message:"publicación debe ser true o false"});
    }

    try {
        const post= await actualizarPublicación(id,{
          title: title.trim(),
          content: content.trim(),
          published,
        });

        if (!post) {
            return res.status(404).json({ message: "Publicación no encontrada" });
        }

        return res.json(post);
    } catch (error) {
        next(error);
    }
};

export async function deletePost(req, res, next) {
  const id = Number(req.params.id);

  if (!/^\d+$/.test(req.params.id) || id < 1 || id > 2147483647) {
    return res.status(400).json({ message: "El ID no es válido" });
  }

  try {
    const rowCount  = await eliminarPublicacion(id);

    if (rowCount === 0) {
      return res.status(404).json({ message: "Publicación no encontrada" });
    }

    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
};