insert into public.categories (name, slug) values
('Buffet', 'buffet'),
('Espaços', 'espacos'),
('Decoração', 'decoracao'),
('Fotografia', 'fotografia'),
('Música', 'musica'),
('Bolos e doces', 'bolos-doces'),
('Recreação', 'recreacao'),
('Churrasco', 'churrasco')
on conflict do nothing;
