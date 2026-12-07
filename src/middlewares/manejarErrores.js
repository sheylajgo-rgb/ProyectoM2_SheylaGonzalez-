export function manejarErrores(error, req, res, next) {
  console.error(error);

  const status = error.status || 500;
  const message = status === 400
    ? "La solicitud contiene datos inválidos"
    : "Ocurrió un error en el servidor";

  return res.status(status).json({ message });
}