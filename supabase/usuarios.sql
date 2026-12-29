-- Rode DEPOIS de criar os 2 usuários em Authentication > Users. Troque os e-mails.
insert into usuarios (user_id)
select id from auth.users where email in ('seu@email.com', 'cliente@email.com');
