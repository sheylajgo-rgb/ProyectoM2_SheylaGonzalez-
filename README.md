# Mini Blog app

Es una API REST para administrar autores, publicaciones y comentarios. Forma parte de un proyecto integrador del módulo 2 de Henry.

## Despliegue 
**API desplegada:** [Ver y probar Mini Blog en Swagger](https://miniblog-app-production.up.railway.app) 

## indice 
- [Tecnología usadas](#tecnologías-usadas)
- [instalación local](#instalación-local)
- [rutas](#rutas)
- [Flujo de la app](#flujo-de-la-app)
    - [Ejemplo con comentarios](#ejemplo-con-comentarios)
- [### Pruebas manuales con Thunder Client](#pruebas-manuales-con-thunder-client)
- [Ejemplo de comentario](#ejemplo-de-comentario)
- [Pruebas](#pruebas)
- [Despliegue](#despliegue)
- [Futuras mejoras](#futuras-mejoras)
- [Uso de la inteligencia artifical](#documentación-de-la-api)

## Tecnologías usadas

- Node.js, Express y PostgreSQL
- `pg` para la conexión a PostgreSQL
- Vitest y Supertest para las pruebas

## Instalación local 

1. Desde la raíz del proyecto, ejecuta `npm install` para instalar las
   dependencias de la API, incluido `pg`, y las herramientas de prueba
   Vitest y Supertest.
2. Copia `.env.example` a `.env` y configura `DB_HOST`, `DB_PORT`,
   `DB_NAME`, `DB_USER` y `DB_PASSWORD` con los datos de *tu PostgreSQL local*.
3. Para una instalación nueva, crea la base `miniblog_app` en PostgreSQL.
   Ejecuta `src/db/setup.sql` y después `src/db/seed.sql` en esa base.
   Usa un rol con permisos para crear las tablas. El rol de `DB_USER`
   debe tener acceso a las tablas y a sus secuencias.
4. Ejecuta `npm start`. Por defecto, la API escucha en `http://localhost:3000`.
   Para trabajar con reinicio automático, usa `npm run dev`.

## Rutas

| Método | Ruta | Acción |
| --- | --- | --- |
| GET | `/health` | Comprueba que la API está activa |
| GET | `/authors` | Lista los autores |
| GET | `/authors/:id` | Consulta un autor |
| POST | `/authors` | Crea un autor |
| PUT | `/authors/:id` | Actualiza un autor |
| DELETE | `/authors/:id` | Elimina un autor |
| GET | `/posts` | Lista las publicaciones con el nombre del autor |
| GET | `/posts/author/:authorId` | Lista las publicaciones de un autor por su ID |
| GET | `/posts/:id` | Consulta una publicación |
| POST | `/posts` | Crea una publicación |
| PUT | `/posts/:id` | Actualiza una publicación |
| DELETE | `/posts/:id` | Elimina una publicación |
| POST | `/posts/:postId/comments` | Crea un comentario |
| GET | `/posts/:postId/comments` | Lista los comentarios de una publicación |

## Flujo de la app 
1. El usuario envía una petición a la API desde Thunder Client o desde [Swagger UI en Railway](https://miniblog-app-production.up.railway.app/). En Swagger UI, selecciona **Servidor actual**, elige una ruta y pulsa **Try it out** y luego **Execute**.
2. La ruta de Express identifica el metódo, que puede ser (GET, PUT, POST, DELETE), LA URL y llama al controlador
3. El controlador valida los datos y llama al servicio correspondiente 
4. El servidor consulta a PostgreSQL mediante `pg` y devuleve el resultado al controlador
5. El controlador envía la respuesta en formato JSON con el código HTTP correspondiente 
    si ocurre un error inesperado, lo derive al Middleware de errores 
 ### Ejemplo con comentarios 
    - `POST/ posts/1/comments` recibe el ID del autor y el texto del comentario. Si se guarda correctamente, la API develve `201 Created`
    - `GET/posts/1/comments` devuelve los cometarios de esa publicación con `200, OK`
    - `DELETE/posts/1/` elimina la publicación y PostgresSQL sus cometarios en cascada


## Pruebas manuales con Thunder Client

Las rutas de la API se probaron manualmente con **Thunder Client**, una
extensión de Visual Studio Code. Para repetir las pruebas, inicia el servidor
con `npm start` y usa `http://localhost:3000` como URL base.

Por ejemplo, envía `GET http://localhost:3000/health`. La respuesta esperada
es `200 OK` con `"status": "ok"`.

### Ejemplo de comentario

    Envía `POST /posts/1/comments` con este cuerpo JSON. La publicación y el autor deben existir.

 ```json
    {
     "author_id": 1,
     "content": "Mi primer comentario"
    }
 ```
    La API devuelve `201 Created`. Al eliminar una publicación, PostgreSQL
    elimina sus comentarios en cascada.

## Pruebas

Con PostgreSQL activo y la base de pruebas configurada con el esquema y
los datos de ejemplo, ejecuta:

```bash
npm test -- --run
```

Última ejecución local verificada: **26 pruebas aprobadas en 4 archivos**.

## Documentación de la API
El funcionamiento de la API está documentada en [openapi.yaml](openapi.yaml). Puedes abrirlo con Swagger viewer para explorar de forma visual las rutas, los datos que reciben y las respuestas que devuelven.

## Futuras mejoras 

- Imcorporar autenticación para identificar a quien crea una publicación o un comentario
- agregar paginación al listado de publicaciones y comentarios 
- permitir filtrar publicaciones por autor o por estado de publicación 

## Uso de inteligencia artificial

Utilicé ChatGPT como apoyo para resolver dudas sobre Express, PostgreSQL
y las pruebas de la API. También lo usé para revisar la documentación de
OpenAPI y entender cómo publicar Swagger UI en Railway.

Prompt 1: 
Aclárame una duda. Sé que se usa el Current Time Stamps para asignarle como la fecha y la hora de la creación, ya sea de un post, de un user o de un comentario, pero sé que hay una opción en que se, se pone la, el tiempo actual sin importar la barrera geográfica. Sino que se pone la hora y la fecha local

![Promt 1: Duda sobre Current_TIMESTAMP](/docs/ia/Current-Time-Stamps.png)

Prompt 2:
¿Dónde veo el número de columnas?
![Duda sobre donde ver el nro. de columnas en OpenApi](/docs/ia/nro-columna-openapi.png)

Entre las consultas que hice estuvieron cómo cargar `openapi.yaml` desde
la raíz del proyecto y cómo mostrar Swagger en la ruta principal de la API.

Prompt : 
Porque no me toma el openapi.yaml?
![Prompt 3: Duda sobre openapi.yaml](/docs/ia/Openapi-yaml.png)

Comprobé el despliegue desde Swagger consultando las publicaciones y creando
un comentario de prueba. También ejecuté `npm test` en VS Code y pasaron
las 26 pruebas con Vitest.

Prompt 4: 
Cómo puedo ver mi API desplegada
![Prompt 4: Api desplegada](/docs/ia/API-desplegada.png)
