import { json } from 'express';
import pool from '../db/config.js';
import { listarAutores,
         buscarAuthorPorId,
         crearAutor,
         actualizarAutor,
         eliminarAutor
        } from '../../services/authors.service.js';
import { validarAutor } from '../validaciones/validarAutor.js';


export async function getAllAuthors(req, res){
    try{
        const autores= await listarAutores();
        return res.json(autores);
    }catch(error){
        console.error(error.message);
        res.status(500).json({message: 'No se puedieron obtener los autores'});
    }
};

export async function getAuthorById(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return res.status(400).json({ message: "El ID debe ser un entero positivo válido" });
    }

    try {
        const autor = await buscarAuthorPorId(id);

        if (!autor) {
            return res.status(404).json({ message: "Autor no encontrado" });
        }

        return res.status(200).json(autor);
    } catch (error) {
        next(error);
    }
};


export async function createAuthor(req, res, next) {
    const { name, email, bio = null, edad = null } = req.body ?? {};
    const mensaje= validarAutor({ name, email, edad });
    if (mensaje) {
        return res.status(400).json({ message: mensaje });
    }
    try {
        const autor= await crearAutor({
            name: name.trim(),
            email: email.trim(),
            bio,
            edad,
        });

        return res.status(201).json(autor);
    } catch (error) {
        if (error.code === "23505") {
            return res.status(400).json({ message: "El correo ya existe" });
        }

        next(error);
    }
};

export async function updateAuthor(req, res, next) {
    const id = Number(req.params.id);
    const { name, email, bio = null, edad = null } = req.body ?? {};

    if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return res.status(400).json({ message: "El ID debe ser un entero positivo válido" });
    }

    const mensaje = validarAutor({ name, email, edad });
    if (mensaje) {
        return res.status(400).json({ message: mensaje });
    }

    try {
        const autor= await actualizarAutor(id,{
            name: name.trim(),
            email: email.trim(),
            bio, 
            edad,
        });
        
        if (!autor) {
            return res.status(404).json({ message: "Autor no encontrado" });
        }

        return res.json(autor);
    } catch (error) {
        if (error.code === "23505") {
            return res.status(400).json({ message: "El correo ya existe" });
        }

        next(error);
    }
};

export async function deleteAuthor(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return res.status(400).json({ message: "El ID debe ser un entero positivo válido" });
    }

    try {
        const rowCount= await eliminarAutor(id);

        if (rowCount === 0) {
            return res.status(404).json({ message: "Autor no encontrado" });
        }

        return res.status(204).end();
    } catch (error) {
        if (error.code === "23503") {
            return res.status(400).json({ message: "El autor tiene publicaciones asociadas" });
        }

        next(error);
    }
};

