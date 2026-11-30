-- Optional community fixtures. Demo identities have reserved usernames and no sign-in credentials.

-- All referenced existing catalog IDs come from migration 002-reference.sql.

SET time_zone = '+00:00';
START TRANSACTION;
SET @demo_now = UTC_TIMESTAMP(3);
SET @demo_user_1 = '7429bfe4-105e-41ed-8091-000000000001';
SET @demo_user_2 = '7429bfe4-105e-41ed-8091-000000000002';
SET @demo_user_3 = '7429bfe4-105e-41ed-8091-000000000003';
SET @demo_user_4 = '7429bfe4-105e-41ed-8091-000000000004';
SET @demo_user_5 = '7429bfe4-105e-41ed-8091-000000000005';
SET @demo_user_6 = '7429bfe4-105e-41ed-8091-000000000006';
SET @demo_user_7 = '7429bfe4-105e-41ed-8091-000000000007';
SET @demo_user_8 = '7429bfe4-105e-41ed-8091-000000000008';
SET @demo_user_9 = '7429bfe4-105e-41ed-8091-000000000009';
SET @demo_user_10 = '7429bfe4-105e-41ed-8091-000000000010';

INSERT INTO auth_users (id, name, email, emailVerified, createdAt, updatedAt) VALUES
  (@demo_user_1, 'demo_neonframe', CONCAT(SHA2('demo_neonframe', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 35 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 35 DAY), INTERVAL 0 HOUR)),
  (@demo_user_2, 'demo_moxsignal', CONCAT(SHA2('demo_moxsignal', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 36 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 36 DAY), INTERVAL 0 HOUR)),
  (@demo_user_3, 'demo_badlandsmiles', CONCAT(SHA2('demo_badlandsmiles', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 37 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 37 DAY), INTERVAL 0 HOUR)),
  (@demo_user_4, 'demo_relicfiles', CONCAT(SHA2('demo_relicfiles', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 38 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 38 DAY), INTERVAL 0 HOUR)),
  (@demo_user_5, 'demo_watsonwalk', CONCAT(SHA2('demo_watsonwalk', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 39 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 39 DAY), INTERVAL 0 HOUR)),
  (@demo_user_6, 'demo_afterlifetabs', CONCAT(SHA2('demo_afterlifetabs', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 40 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 40 DAY), INTERVAL 0 HOUR)),
  (@demo_user_7, 'demo_rippernotes', CONCAT(SHA2('demo_rippernotes', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 41 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 41 DAY), INTERVAL 0 HOUR)),
  (@demo_user_8, 'demo_pacificawave', CONCAT(SHA2('demo_pacificawave', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 42 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 42 DAY), INTERVAL 0 HOUR)),
  (@demo_user_9, 'demo_heywoodlines', CONCAT(SHA2('demo_heywoodlines', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 43 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 43 DAY), INTERVAL 0 HOUR)),
  (@demo_user_10, 'demo_samuraistatic', CONCAT(SHA2('demo_samuraistatic', 256), '@account.invalid'), 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 44 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 44 DAY), INTERVAL 0 HOUR))
ON DUPLICATE KEY UPDATE id = IF(id = VALUES(id), id, NULL);

INSERT INTO profiles (user_id, username, hide_spoilers, first_community_at, created_at) VALUES
  (@demo_user_1, 'demo_neonframe', 1, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 24 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 35 DAY), INTERVAL 0 HOUR)),
  (@demo_user_2, 'demo_moxsignal', 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 25 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 36 DAY), INTERVAL 0 HOUR)),
  (@demo_user_3, 'demo_badlandsmiles', 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 26 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 37 DAY), INTERVAL 0 HOUR)),
  (@demo_user_4, 'demo_relicfiles', 1, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 27 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 38 DAY), INTERVAL 0 HOUR)),
  (@demo_user_5, 'demo_watsonwalk', 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 28 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 39 DAY), INTERVAL 0 HOUR)),
  (@demo_user_6, 'demo_afterlifetabs', 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 29 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 40 DAY), INTERVAL 0 HOUR)),
  (@demo_user_7, 'demo_rippernotes', 1, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 30 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 41 DAY), INTERVAL 0 HOUR)),
  (@demo_user_8, 'demo_pacificawave', 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 31 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 42 DAY), INTERVAL 0 HOUR)),
  (@demo_user_9, 'demo_heywoodlines', 0, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 32 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 43 DAY), INTERVAL 0 HOUR)),
  (@demo_user_10, 'demo_samuraistatic', 1, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 33 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 44 DAY), INTERVAL 0 HOUR))
ON DUPLICATE KEY UPDATE user_id = user_id;

INSERT INTO outing_templates (id, district_id, title, prompt, position) VALUES
  ('demo-watson-reflections', 'watson', 'After the rain', 'Find a light that turns up twice, once on the sign and once in a puddle or a shop window. Move a few steps and describe what changes between the two views.', 101),
  ('demo-westbrook-warm-window', 'westbrook', 'A warmer window', 'Look for a storefront that casts a warmer light than the street. Write down what you can see from the boundary between the two colors.', 102),
  ('demo-pacifica-sound-break', 'pacifica', 'Where the street goes quiet', 'Walk from a busy spot to a sheltered corner. When the traffic drops away, stop and listen for one sound that was there all along.', 103),
  ('demo-heywood-doorway', 'heywood', 'The doorway that stands out', 'Choose a door, gate, or stairwell you could describe to a friend without sharing a map. What makes it recognizable from half a block away?', 104)
ON DUPLICATE KEY UPDATE id = IF(id = VALUES(id), id, NULL);

INSERT INTO discussions (id, author_id, title, body, tag, spoiler, accent, character_id, district_id, created_at) VALUES
  ('demo-watson-market-after-rain', @demo_user_1, 'Watson after rain: where do you stop for a photo?', 'I tried shooting the same Watson stall before and after rain. The second shot only worked when I put the light behind V. Does anyone have a good spot for a wide frame with both the signs and people in it?', 'Night City', 0, 'red', NULL, 'watson', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 1 DAY), INTERVAL 0 HOUR)),
  ('demo-judy-scenes-beyond-the-main-quest', @demo_user_2, 'Small Judy scenes that say more than the big speeches', 'I like how much you learn about Judy from the way she looks at a braindance edit. She cares who controls the story in a way you can actually see in her work. What smaller moments stood out to you? No late-game reveals, please.', 'Characters', 0, 'yellow', 'judy-alvarez', NULL, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 2 DAY), INTERVAL 0 HOUR)),
  ('demo-badlands-drive-no-map', @demo_user_3, 'A Badlands drive with the minimap off', 'I turned the minimap off for a night drive out of the city. Following the horizon made the return trip feel like a different road. I would try it at sunrise next. What is your favorite way to get out of Night City for a while?', 'Night City', 0, 'red', NULL, NULL, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 3 DAY), INTERVAL 0 HOUR)),
  ('demo-ending-stays-with-you', @demo_user_4, 'Which ending changed how you read the opening?', 'Replaying the opening after the Star ending made me notice how much the early dialogue is about who gets to choose their future. I used to hear all of it as ambition. Did an ending change what you paid attention to on a second run?', 'Story', 1, 'cyan', 'v', NULL, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 4 DAY), INTERVAL 0 HOUR)),
  ('demo-heywood-neighborhood-detour', @demo_user_9, 'Heywood deserves a walk with no quest marker', 'I used to sprint through Heywood between gigs. This time I followed the side streets on foot and stopped at a food stand. It felt like a neighborhood someone lives in. Which unmarked corner should I look for next?', 'Night City', 0, 'red', NULL, 'heywood', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 5 DAY), INTERVAL 0 HOUR)),
  ('demo-samurai-album-case', @demo_user_10, 'Sell me on your favorite Samurai track', 'I usually reach for Never Fade Away, but I want to revisit the tracks that convinced people to listen to the whole set. Pick one and tell me exactly when it won you over.', 'Characters', 0, 'yellow', 'johnny-silverhand', NULL, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 6 DAY), INTERVAL 0 HOUR)),
  ('demo-build-reset-favorite-tool', @demo_user_7, 'What one tool survived your last build reset?', 'I swapped my usual stealth build for something louder, then put the same utility back almost immediately. I like having one way to get out of a bad situation that depends on timing. What single perk or piece of gear do you miss when you change builds?', 'Community', 0, 'cyan', NULL, NULL, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 7 DAY), INTERVAL 0 HOUR)),
  ('demo-pacifica-night-sound', @demo_user_8, 'Pacifica after midnight, headphones on', 'I crossed the same part of Pacifica at noon and late at night. At night the distant speakers stood out against the wind. Anyone else collect little details like this for the district journal?', 'Night City', 0, 'red', NULL, 'pacifica', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 8 DAY), INTERVAL 0 HOUR)),
  ('demo-fixer-phone-calls', @demo_user_6, 'Fixer calls that make a gig memorable', 'Some jobs stick in my head because of one sentence before you ever get to the door. The way a fixer introduces a job can tell you who they think is expendable. Which introductions made you pay more attention to the job?', 'Community', 0, 'cyan', NULL, NULL, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 9 DAY), INTERVAL 0 HOUR)),
  ('demo-westbrook-photo-route', @demo_user_1, 'Three stops for a low-light Japantown photo walk', 'My current route is a busy corner for motion, a covered passage with reflections, then a quiet side street for a portrait. What would you add for one good contrast shot?', 'Night City', 0, 'red', NULL, 'westbrook', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 11 DAY), INTERVAL 0 HOUR)),
  ('demo-v-roleplay-no-reload', @demo_user_4, 'Do you reload when a choice goes wrong?', 'I''m trying a run where V has to live with every awkward dialogue choice. It changed how I approach jobs with incomplete information. Where do you draw the line between staying in character and reloading to try a different outcome?', 'Story', 0, 'cyan', 'v', NULL, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 13 DAY), INTERVAL 0 HOUR)),
  ('demo-spoiler-free-first-night', @demo_user_5, 'One spoiler-free tip for a first night in the city', 'A friend just started and asked me what to do between major jobs. My answer was to pick a neighborhood and walk one block instead of driving everywhere. What single thing would you tell a new player to try?', 'Community', 0, 'cyan', NULL, NULL, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 15 DAY), INTERVAL 0 HOUR)),
  ('demo-little-details-ripperdoc', @demo_user_7, 'Ripperdoc offices have so much character', 'I like looking at what''s on the shelf or laid out on the workbench before talking to a ripperdoc. Some rooms seem built for a regular patient and some feel like a showroom. Any small details you noticed?', 'Characters', 0, 'yellow', NULL, 'watson', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 17 DAY), INTERVAL 0 HOUR)),
  ('demo-night-city-outing-little-win', @demo_user_9, 'Share one small win from a Night City outing', 'I finally finished an outing instead of running off to chase the next marker. I wrote down where the street opened up enough to see the skyline. What tiny thing did you notice only because you were looking for it?', 'Community', 0, 'cyan', NULL, 'heywood', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 19 DAY), INTERVAL 0 HOUR)),
  ('demo-spoiler-johnny-accountability', @demo_user_10, 'Does Johnny ever learn how to apologize?', 'On a replay I paid less attention to whether Johnny says the right thing and more to whether he changes what he does next. The oil fields scene felt different with that in mind. What did you make of it?', 'Story', 1, 'cyan', 'johnny-silverhand', NULL, DATE_ADD(DATE_SUB(@demo_now, INTERVAL 23 DAY), INTERVAL 0 HOUR))
ON DUPLICATE KEY UPDATE id = id;

INSERT INTO discussion_replies (id, discussion_id, author_id, body, created_at) VALUES
  ('7429bfe4-105e-41ed-8092-000000000001', 'demo-watson-market-after-rain', @demo_user_5, 'Try stepping back until a canopy frames the top. The stall reads better if the bright signs are a small part of the shot.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 1 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000002', 'demo-watson-market-after-rain', @demo_user_8, 'Leave room for the puddle at the bottom. It leads your eye to the stall without making the whole thing a wall of neon.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 1 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000003', 'demo-watson-market-after-rain', @demo_user_1, 'I went back and the canopy tip worked. Much less flat when the crowd was visible too.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 1 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000004', 'demo-judy-scenes-beyond-the-main-quest', @demo_user_7, 'The scenes where she is working are my favorites too. She can hold a conversation while quietly fixing three things the player barely notices.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 2 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000005', 'demo-judy-scenes-beyond-the-main-quest', @demo_user_4, 'I noticed how often she asks a direct question and then actually waits for your answer. That pause does more than another line of dialogue.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 2 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000006', 'demo-judy-scenes-beyond-the-main-quest', @demo_user_1, 'Her workstation tells you a lot about her before she says a word. It''s one of my favorite rooms to revisit with photo mode.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 2 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000007', 'demo-badlands-drive-no-map', @demo_user_1, 'Start the drive just before dawn. The city stays dark in your rear view while the road ahead starts to turn gray.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 3 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000008', 'demo-badlands-drive-no-map', @demo_user_9, 'I do a slower version on a bike. Stopping before you pick a destination makes it feel like a trip rather than a route between jobs.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 3 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000009', 'demo-badlands-drive-no-map', @demo_user_3, 'Tried it before dawn this time. The stretch just outside the lights was absolutely the best part.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 3 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000010', 'demo-ending-stays-with-you', @demo_user_3, 'The Star made the city itself feel like a choice you can leave behind. That wasn''t how I read the early conversations the first time.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 4 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000011', 'demo-ending-stays-with-you', @demo_user_6, 'I played the Devil first. Going back, the small moments where someone offers help for a price stood out much more.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 4 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000012', 'demo-ending-stays-with-you', @demo_user_10, 'Even the opening arguments over recognition land differently once you know what the game is willing to take away.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 4 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000013', 'demo-heywood-neighborhood-detour', @demo_user_5, 'Pick a block and do two loops, one on each side of the street. I spotted a route underneath an overpass I had always driven over.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 5 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000014', 'demo-heywood-neighborhood-detour', @demo_user_8, 'Try the same walk with music turned down. The voices and traffic change when you leave the main road.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 5 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000015', 'demo-heywood-neighborhood-detour', @demo_user_6, 'The little gaps between storefronts are my favorite. Even one bench can tell you more than a whole strip of advertisements.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 5 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000016', 'demo-samurai-album-case', @demo_user_6, 'Chippin’ In for the way it announces itself before the vocals. I understood why a crowd would take to it immediately.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 6 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000017', 'demo-samurai-album-case', @demo_user_4, 'Archangel grew on me because it sounds like a band playing in a room, with everyone pushing the tempo a little.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 6 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000018', 'demo-samurai-album-case', @demo_user_10, 'Archangel was the one I hadn''t given much time. Good call about the rhythm.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 6 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000019', 'demo-build-reset-favorite-tool', @demo_user_3, 'Air Dash. I change damage perks much more easily than I change how I move from one side of the street to the other.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 7 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000020', 'demo-build-reset-favorite-tool', @demo_user_5, 'I always miss optical camo. Even when I''m not going for a quiet run, I like being able to get out of a messy one.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 7 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000021', 'demo-build-reset-favorite-tool', @demo_user_6, 'Quick melee is enough for me. I forget about it until I change a loadout and need to buy myself a second.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 7 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000022', 'demo-pacifica-night-sound', @demo_user_1, 'I do the same thing, then add a screenshot taken from exactly the same angle. Two views make the change much easier to spot.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 8 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000023', 'demo-pacifica-night-sound', @demo_user_5, 'I keep separate notes for the weather and the time in case I want to try reproducing the effect on another save.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 8 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000024', 'demo-pacifica-night-sound', @demo_user_9, 'My favorite notes are short enough to read on a second walk. A landmark and one detail is plenty.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 8 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000025', 'demo-fixer-phone-calls', @demo_user_7, 'I remember the quiet calls most. They make it sound like the person trusts you to notice what they left out.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 9 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000026', 'demo-fixer-phone-calls', @demo_user_4, 'My favorites give you just enough detail to make a guess and then let the setting prove you wrong.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 9 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000027', 'demo-fixer-phone-calls', @demo_user_9, 'Sometimes the callback matters more to me. Hearing a fixer react to what you did makes even a small gig feel specific.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 9 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000028', 'demo-westbrook-photo-route', @demo_user_2, 'Find a room or storefront with a warmer light than the street outside. Shoot the transition with both colors in frame.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 11 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000029', 'demo-westbrook-photo-route', @demo_user_8, 'Do one frame from higher up if you can. That makes traffic part of the composition instead of background noise.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 11 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000030', 'demo-westbrook-photo-route', @demo_user_1, 'The warm storefront gave me the contrast I wanted. I''ll add it between the reflection and the portrait.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 11 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000031', 'demo-v-roleplay-no-reload', @demo_user_3, 'I stick with the dialogue decisions. If I misunderstand a button prompt or hit the wrong control, I give myself a redo.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 13 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000032', 'demo-v-roleplay-no-reload', @demo_user_7, 'I make a save before I commit to a run, then use it later to look at the alternate choices once I''ve finished.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 13 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000033', 'demo-v-roleplay-no-reload', @demo_user_6, 'Letting V be wrong makes the next conversation matter more to me. The characters react to what I did, even if it wasn''t flattering.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 13 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000034', 'demo-spoiler-free-first-night', @demo_user_8, 'Take a route you''ve only seen during the day and go back after dark. A lot of the joy is just seeing the city change.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 15 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000035', 'demo-spoiler-free-first-night', @demo_user_3, 'Try the handling on a few vehicles before saving up for one. A bike changed which roads I liked enough to revisit.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 15 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000036', 'demo-spoiler-free-first-night', @demo_user_2, 'Leave one free slot in your plan for a side story you bumped into by walking. Following a list isn''t everything.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 15 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000037', 'demo-little-details-ripperdoc', @demo_user_5, 'The chairs in the waiting areas stood out to me. Some are tucked away and some leave you out in the middle of the room.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 17 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000038', 'demo-little-details-ripperdoc', @demo_user_9, 'I look at how far the seat is from the door. A couple of the rooms feel like places where people might actually be comfortable waiting.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 17 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000039', 'demo-little-details-ripperdoc', @demo_user_2, 'A screen set up so the customer can see it makes a surprisingly big difference to how I read the room.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 17 DAY), INTERVAL 12 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000040', 'demo-night-city-outing-little-win', @demo_user_1, 'I found a shot where a row of lights reflected in the windows on the opposite side. I had never looked back from that corner.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 19 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000041', 'demo-night-city-outing-little-win', @demo_user_8, 'There was a point where the sound of the traffic changed as I walked under a roof. I would have missed it on a bike.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 19 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000042', 'demo-spoiler-johnny-accountability', @demo_user_4, 'I like that the dialogue can be uncomfortable even when you agree with him. It makes a neat apology feel out of character.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 23 DAY), INTERVAL 4 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000043', 'demo-spoiler-johnny-accountability', @demo_user_7, 'Some of the quieter scenes afterward sell the change more for me. He gives V enough room to have a different opinion.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 23 DAY), INTERVAL 8 HOUR)),
  ('7429bfe4-105e-41ed-8092-000000000044', 'demo-spoiler-johnny-accountability', @demo_user_2, 'I can believe he''s trying while still thinking that some of his choices are hard to forgive. That''s what keeps the scene interesting.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 23 DAY), INTERVAL 12 HOUR))
ON DUPLICATE KEY UPDATE id = id;

INSERT INTO discussion_likes (user_id, discussion_id) VALUES
  (@demo_user_2, 'demo-watson-market-after-rain'),
  (@demo_user_5, 'demo-watson-market-after-rain'),
  (@demo_user_8, 'demo-watson-market-after-rain'),
  (@demo_user_9, 'demo-watson-market-after-rain'),
  (@demo_user_10, 'demo-watson-market-after-rain'),
  (@demo_user_1, 'demo-judy-scenes-beyond-the-main-quest'),
  (@demo_user_4, 'demo-judy-scenes-beyond-the-main-quest'),
  (@demo_user_6, 'demo-judy-scenes-beyond-the-main-quest'),
  (@demo_user_7, 'demo-judy-scenes-beyond-the-main-quest'),
  (@demo_user_9, 'demo-judy-scenes-beyond-the-main-quest'),
  (@demo_user_1, 'demo-badlands-drive-no-map'),
  (@demo_user_5, 'demo-badlands-drive-no-map'),
  (@demo_user_8, 'demo-badlands-drive-no-map'),
  (@demo_user_9, 'demo-badlands-drive-no-map'),
  (@demo_user_3, 'demo-ending-stays-with-you'),
  (@demo_user_6, 'demo-ending-stays-with-you'),
  (@demo_user_7, 'demo-ending-stays-with-you'),
  (@demo_user_9, 'demo-ending-stays-with-you'),
  (@demo_user_10, 'demo-ending-stays-with-you'),
  (@demo_user_1, 'demo-heywood-neighborhood-detour'),
  (@demo_user_5, 'demo-heywood-neighborhood-detour'),
  (@demo_user_6, 'demo-heywood-neighborhood-detour'),
  (@demo_user_8, 'demo-heywood-neighborhood-detour'),
  (@demo_user_2, 'demo-samurai-album-case'),
  (@demo_user_4, 'demo-samurai-album-case'),
  (@demo_user_6, 'demo-samurai-album-case'),
  (@demo_user_7, 'demo-samurai-album-case'),
  (@demo_user_8, 'demo-samurai-album-case'),
  (@demo_user_9, 'demo-samurai-album-case'),
  (@demo_user_1, 'demo-build-reset-favorite-tool'),
  (@demo_user_3, 'demo-build-reset-favorite-tool'),
  (@demo_user_5, 'demo-build-reset-favorite-tool'),
  (@demo_user_6, 'demo-build-reset-favorite-tool'),
  (@demo_user_10, 'demo-build-reset-favorite-tool'),
  (@demo_user_1, 'demo-pacifica-night-sound'),
  (@demo_user_2, 'demo-pacifica-night-sound'),
  (@demo_user_5, 'demo-pacifica-night-sound'),
  (@demo_user_9, 'demo-pacifica-night-sound'),
  (@demo_user_2, 'demo-fixer-phone-calls'),
  (@demo_user_4, 'demo-fixer-phone-calls'),
  (@demo_user_7, 'demo-fixer-phone-calls'),
  (@demo_user_9, 'demo-fixer-phone-calls'),
  (@demo_user_2, 'demo-westbrook-photo-route'),
  (@demo_user_3, 'demo-westbrook-photo-route'),
  (@demo_user_5, 'demo-westbrook-photo-route'),
  (@demo_user_8, 'demo-westbrook-photo-route'),
  (@demo_user_9, 'demo-westbrook-photo-route'),
  (@demo_user_1, 'demo-v-roleplay-no-reload'),
  (@demo_user_3, 'demo-v-roleplay-no-reload'),
  (@demo_user_6, 'demo-v-roleplay-no-reload'),
  (@demo_user_7, 'demo-v-roleplay-no-reload'),
  (@demo_user_9, 'demo-v-roleplay-no-reload'),
  (@demo_user_1, 'demo-spoiler-free-first-night'),
  (@demo_user_2, 'demo-spoiler-free-first-night'),
  (@demo_user_3, 'demo-spoiler-free-first-night'),
  (@demo_user_6, 'demo-spoiler-free-first-night'),
  (@demo_user_8, 'demo-spoiler-free-first-night'),
  (@demo_user_9, 'demo-spoiler-free-first-night'),
  (@demo_user_2, 'demo-little-details-ripperdoc'),
  (@demo_user_5, 'demo-little-details-ripperdoc'),
  (@demo_user_6, 'demo-little-details-ripperdoc'),
  (@demo_user_9, 'demo-little-details-ripperdoc'),
  (@demo_user_1, 'demo-night-city-outing-little-win'),
  (@demo_user_3, 'demo-night-city-outing-little-win'),
  (@demo_user_5, 'demo-night-city-outing-little-win'),
  (@demo_user_8, 'demo-night-city-outing-little-win'),
  (@demo_user_2, 'demo-spoiler-johnny-accountability'),
  (@demo_user_4, 'demo-spoiler-johnny-accountability'),
  (@demo_user_6, 'demo-spoiler-johnny-accountability'),
  (@demo_user_7, 'demo-spoiler-johnny-accountability'),
  (@demo_user_9, 'demo-spoiler-johnny-accountability')
ON DUPLICATE KEY UPDATE user_id = user_id;

INSERT INTO fan_poll_votes (user_id, option_id) VALUES
  (@demo_user_1, 'judy-alvarez'),
  (@demo_user_2, 'judy-alvarez'),
  (@demo_user_3, 'panam-palmer'),
  (@demo_user_4, 'johnny-silverhand'),
  (@demo_user_5, 'judy-alvarez'),
  (@demo_user_6, 'panam-palmer'),
  (@demo_user_7, 'judy-alvarez'),
  (@demo_user_8, 'panam-palmer'),
  (@demo_user_9, 'judy-alvarez'),
  (@demo_user_10, 'johnny-silverhand'),
  (@demo_user_1, 'panam-palmer'),
  (@demo_user_6, 'johnny-silverhand'),
  (@demo_user_9, 'panam-palmer'),
  (@demo_user_4, 'judy-alvarez'),
  (@demo_user_10, 'panam-palmer')
ON DUPLICATE KEY UPDATE user_id = user_id;

INSERT INTO favorite_characters (user_id, character_id) VALUES
  (@demo_user_1, 'v'),
  (@demo_user_2, 'judy-alvarez'),
  (@demo_user_3, 'v'),
  (@demo_user_4, 'johnny-silverhand'),
  (@demo_user_5, 'judy-alvarez'),
  (@demo_user_6, 'v'),
  (@demo_user_7, 'v'),
  (@demo_user_8, 'judy-alvarez'),
  (@demo_user_9, 'judy-alvarez'),
  (@demo_user_10, 'johnny-silverhand'),
  (@demo_user_1, 'judy-alvarez'),
  (@demo_user_6, 'johnny-silverhand'),
  (@demo_user_4, 'v'),
  (@demo_user_9, 'v')
ON DUPLICATE KEY UPDATE user_id = user_id;

INSERT INTO saved_districts (user_id, district_id) VALUES
  (@demo_user_1, 'westbrook'),
  (@demo_user_2, 'westbrook'),
  (@demo_user_3, 'heywood'),
  (@demo_user_4, 'watson'),
  (@demo_user_5, 'watson'),
  (@demo_user_6, 'heywood'),
  (@demo_user_7, 'watson'),
  (@demo_user_8, 'pacifica'),
  (@demo_user_9, 'heywood'),
  (@demo_user_10, 'westbrook'),
  (@demo_user_1, 'watson'),
  (@demo_user_8, 'westbrook')
ON DUPLICATE KEY UPDATE user_id = user_id;

INSERT INTO character_collection_ratings (user_id, rating) VALUES
  (@demo_user_1, 5),
  (@demo_user_2, 4),
  (@demo_user_3, 5),
  (@demo_user_4, 4),
  (@demo_user_5, 4),
  (@demo_user_6, 5),
  (@demo_user_7, 5),
  (@demo_user_8, 4),
  (@demo_user_9, 4),
  (@demo_user_10, 5)
ON DUPLICATE KEY UPDATE rating = rating;

INSERT INTO district_journal_entries (id, user_id, district_id, source_id, note, created_at) VALUES
  ('7429bfe4-105e-41ed-8093-000000000001', @demo_user_1, 'watson', '7429bfe4-105e-41ed-8093-000000000001', 'The puddle outside the market lights up before the rest of the street. Standing under the awning kept the signs and people in the same frame.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 1 DAY), INTERVAL 0 HOUR)),
  ('7429bfe4-105e-41ed-8093-000000000002', @demo_user_2, 'westbrook', '7429bfe4-105e-41ed-8093-000000000002', 'Warm light from a storefront falls across the pavement for about two steps. After that the street looks blue again.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 3 DAY), INTERVAL 0 HOUR)),
  ('7429bfe4-105e-41ed-8093-000000000003', @demo_user_5, 'watson', '7429bfe4-105e-41ed-8093-000000000003', 'The quieter side of the market has a line of benches under an awning. It is much easier to stop there without blocking people.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 6 DAY), INTERVAL 0 HOUR)),
  ('7429bfe4-105e-41ed-8093-000000000004', @demo_user_8, 'pacifica', '7429bfe4-105e-41ed-8093-000000000004', 'The wind got louder when I turned away from the main road, then I could hear a distant speaker again from under the roof.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 8 DAY), INTERVAL 0 HOUR)),
  ('7429bfe4-105e-41ed-8093-000000000005', @demo_user_9, 'heywood', '7429bfe4-105e-41ed-8093-000000000005', 'The red handrail by the recessed doorway is easy to spot even from the opposite sidewalk. Good landmark when meeting someone.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 4 DAY), INTERVAL 0 HOUR)),
  ('7429bfe4-105e-41ed-8093-000000000006', @demo_user_6, 'heywood', '7429bfe4-105e-41ed-8093-000000000006', 'From the shaded side of the street, the open space between two tall buildings frames a narrow slice of skyline.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 10 DAY), INTERVAL 0 HOUR)),
  ('7429bfe4-105e-41ed-8093-000000000007', @demo_user_7, 'watson', '7429bfe4-105e-41ed-8093-000000000007', 'The light in the waiting area is softer than the rest of the block. I want to compare the room with the shops on the next street.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 11 DAY), INTERVAL 0 HOUR)),
  ('7429bfe4-105e-41ed-8093-000000000008', @demo_user_3, 'heywood', '7429bfe4-105e-41ed-8093-000000000008', 'Two storefronts use the same red light, but only one has a bicycle leaning by the entrance. That is the corner I remember.', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 12 DAY), INTERVAL 0 HOUR))
ON DUPLICATE KEY UPDATE id = id;

INSERT INTO outing_runs (id, user_id, template_id, note, in_game_time, started_at, completed_at) VALUES
  ('7429bfe4-105e-41ed-8094-000000000001', @demo_user_1, 'demo-watson-reflections', 'The puddle outside the market lights up before the rest of the street. Standing under the awning kept the signs and people in the same frame.', 'night', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 1 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 1 DAY), INTERVAL 1 HOUR)),
  ('7429bfe4-105e-41ed-8094-000000000002', @demo_user_2, 'demo-westbrook-warm-window', 'Warm light from a storefront falls across the pavement for about two steps. After that the street looks blue again.', 'night', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 3 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 3 DAY), INTERVAL 1 HOUR)),
  ('7429bfe4-105e-41ed-8094-000000000003', @demo_user_5, 'demo-watson-reflections', 'The quieter side of the market has a line of benches under an awning. It is much easier to stop there without blocking people.', 'day', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 6 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 6 DAY), INTERVAL 1 HOUR)),
  ('7429bfe4-105e-41ed-8094-000000000004', @demo_user_8, 'demo-pacifica-sound-break', 'The wind got louder when I turned away from the main road, then I could hear a distant speaker again from under the roof.', 'night', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 8 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 8 DAY), INTERVAL 1 HOUR)),
  ('7429bfe4-105e-41ed-8094-000000000005', @demo_user_9, 'demo-heywood-doorway', 'The red handrail by the recessed doorway is easy to spot even from the opposite sidewalk. Good landmark when meeting someone.', 'day', DATE_ADD(DATE_SUB(@demo_now, INTERVAL 4 DAY), INTERVAL 0 HOUR), DATE_ADD(DATE_SUB(@demo_now, INTERVAL 4 DAY), INTERVAL 1 HOUR))
ON DUPLICATE KEY UPDATE id = id;

COMMIT;
