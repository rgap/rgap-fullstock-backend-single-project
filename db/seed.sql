INSERT INTO categories (id, title, slug, img_src, alt, description)
VALUES
  (1, 'Polos', 'polos', '/images/polos.jpg', 'Hombre luciendo polo azul', 'Polos exclusivos con diseños que todo desarrollador querrá lucir. Ideales para llevar el código a donde vayas.'),
  (2, 'Tazas', 'tazas', '/images/tazas.jpg', 'Tazas con diseño de código', 'Tazas que combinan perfectamente con tu café matutino y tu pasión por la programación.'),
  (3, 'Stickers', 'stickers', '/images/stickers.jpg', 'Stickers de desarrollo web', 'Personaliza tu espacio de trabajo con nuestros stickers únicos y muestra tu amor por el desarrollo web.')
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  slug = EXCLUDED.slug,
  img_src = EXCLUDED.img_src,
  alt = EXCLUDED.alt,
  description = EXCLUDED.description,
  updated_at = CURRENT_TIMESTAMP;

SELECT setval(
  pg_get_serial_sequence('categories', 'id'),
  (SELECT MAX(id) FROM categories)
);
