INSERT INTO users (name, email, bio, edad)
 VALUES
    ('Juan Pérez', 
    'juanp@example.com',
    'Desarrollador web con experiencia en JavaScript y Python.',
    28),
    ('Ana García',
    'anag@example.com',
    'Diseñadora gráfica con experiencia en Adobe Creative Suite.',
    25),
    ('Carlos López',
    'carlosl@example.com',
    'Ingeniero de software con experiencia en Java y C++.',
    30),
    ('María Fernández',
    'mariaf@example.com',
    'Científica de datos con experiencia en Python y R.',
    27),
    ('Luis Martínez',
    'luism@example.com',
    'Analista de negocios con experiencia en SQL y Excel.',
    32);   

INSERT INTO posts (author_id, title, content, published)
VALUES
(
    (SELECT id FROM users WHERE email = 'juanp@example.com'),
       'Primer post', 
       '¡Hola! estoy probando mi blog.', 
       true
    ),
(   
    (SELECT id FROM users WHERE email = 'anag@example.com'),
       'Nueva usando una App',
       'Estoy publicando en mi blog.',
       true
    ),
(
    (SELECT id FROM users WHERE email = 'carlosl@example.com'),
       'Planes para el fin de semana',
       '¿Qué planes tienen para el fin de semana?',
       false
    ), 
(
    (SELECT id FROM users WHERE email = 'mariaf@example.com'),
       'Día libre para leer',
       'Hoy es un buen día para leer un libro.',
       false 
    ),
(
    (SELECT id FROM users WHERE email = 'luism@example.com'),
       'Receta de cocina',
       'Hoy quiero compartir una receta de cocina que me encanta.',
       true
    
);    

