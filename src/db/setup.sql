-- creación de las tabla de user 
CREATE TABLE users(
  id        SERIAL PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  email     VARCHAR(255) NOT NULL UNIQUE,
  bio       TEXT,
  edad      INTEGER CHECK (edad >= 18 AND edad <= 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- creación de las tabla post
CREATE TABLE posts (
  id           SERIAL PRIMARY KEY,
  author_id    INTEGER NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title        VARCHAR(255) NOT NULL CHECK (btrim(title) <> ''),
  content      TEXT NOT NULL CHECK (btrim(content) <> ''),
  published    BOOLEAN NOT NULL DEFAULT false,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- creación de tablas comments
CREATE TABLE public.comments(
  id          SERIAL PRIMARY KEY,
  post_id     INTEGER NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
  author_id   INTEGER NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  content     TEXT NOT NULL CHECK (btrim(content)<>''),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

-- creación del indice

CREATE INDEX idx_posts_author_id ON public.posts (author_id);
CREATE INDEX idx_comments_post_id ON public.comments (post_id);
CREATE INDEX idx_comments_author_id ON public.comments (author_id);


