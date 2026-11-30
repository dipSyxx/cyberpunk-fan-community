-- Apply after the frontend with the matching image keys is live.
START TRANSACTION;

INSERT INTO characters (id, name, role, category, description, image_key, image_alt, image_position, accent, position) VALUES
  ('panam-palmer', 'Panam Palmer', 'Nomad Driver', 'merc', 'An Aldecaldo driver who knows the Badlands by heart and will go a long way for the people she trusts.', 'panam-palmer', 'Panam Palmer in the official Cyberpunk 2077 character portrait', 'center 24%', 'yellow', 4),
  ('jackie-welles', 'Jackie Welles', 'Mercenary', 'merc', 'A Heywood merc who dreams of making it big with V and always makes time for the people back home.', 'jackie-welles', 'Jackie Welles in the official Cyberpunk 2077 character portrait', 'center 24%', 'red', 5),
  ('viktor-vektor', 'Viktor Vektor', 'Ripperdoc', 'tech', 'A Watson ripperdoc and former boxer who gives V straight answers, even when the prognosis is ugly.', 'viktor-vektor', 'Viktor Vektor in the official Cyberpunk 2077 character portrait', 'center 24%', 'cyan', 6),
  ('rogue-amendiares', 'Rogue Amendiares', 'Fixer', 'merc', 'The Afterlife fixer turns rumors, contacts, and hard-won experience into jobs other people cannot reach.', 'rogue-amendiares', 'Rogue Amendiares in the official Cyberpunk 2077 character portrait', 'center 24%', 'yellow', 7),
  ('kerry-eurodyne', 'Kerry Eurodyne', 'Musician', 'rockerboy', 'A former Samurai guitarist who has a career of his own and a complicated relationship with the band that made him famous.', 'kerry-eurodyne', 'Kerry Eurodyne in the official Cyberpunk 2077 character portrait', 'center 24%', 'red', 8),
  ('alt-cunningham', 'Alt Cunningham', 'Netrunner', 'tech', 'A brilliant programmer whose work on digital identity binds her legacy to the history of the Net.', 'alt-cunningham', 'Alt Cunningham in the official Cyberpunk 2077 character portrait', 'center 24%', 'cyan', 9)
ON DUPLICATE KEY UPDATE id = IF(id = VALUES(id), id, NULL);

INSERT INTO character_dilemmas (character_id, question, position) VALUES
  ('panam-palmer', 'When loyalty to the clan clashes with the need to challenge its leader, what should Panam put first?', 4),
  ('jackie-welles', 'When chasing a bigger life puts your closest friend at risk, what would make you walk away from the gig?', 5),
  ('viktor-vektor', 'If a patient can pay for an implant you believe will harm them, who gets the last word?', 6),
  ('rogue-amendiares', 'Should a fixer ever take an unknown merc on a dangerous job if experience would make it safer for everyone else?', 7),
  ('kerry-eurodyne', 'What does an artist owe the collaborators who helped make their work famous when they want to move on?', 8),
  ('alt-cunningham', 'Who should decide what happens to a digital copy of a person once it begins making choices of its own?', 9)
ON DUPLICATE KEY UPDATE character_id = IF(character_dilemmas.character_id = VALUES(character_id), character_dilemmas.character_id, NULL);

UPDATE fan_poll_options
SET character_id = 'panam-palmer'
WHERE id = 'panam-palmer' AND character_id IS NULL;

COMMIT;
