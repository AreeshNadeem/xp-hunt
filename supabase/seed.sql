-- Seeding script for XP Hunt (SideQuest PK)
-- Copy and run this in your Supabase SQL Editor AFTER running schema.sql

INSERT INTO quests (id, title, city, area, category, description, difficulty, xp, time_estimate, budget_pkr)
VALUES
  (
    '1a2f082d-72a2-b281-0081-8b9cad0e1f20',
    'Best nihari in Lahore',
    'Lahore',
    'Anarkali',
    'food',
    'Try nihari from a spot you have never visited before. Photo of the plate required.',
    2,
    80,
    '2–3 hrs',
    'Rs. 300–600'
  ),
  (
    '2b30193e-83b3-c392-1192-9cad0e1f2031',
    'Margalla sunrise hike',
    'Islamabad',
    'Trail 3',
    'adventure',
    'Reach the top before sunrise. Minimum 4km. Capture the view from the top.',
    4,
    150,
    '3–4 hrs',
    'Rs. 0–200'
  ),
  (
    'f81d4fae-7dec-11d0-a765-00a0c91e6bf6',
    'Street art hunt',
    'Karachi',
    'Saddar',
    'photography',
    'Find and photograph 5 different pieces of street art in a single walk.',
    2,
    60,
    '1–2 hrs',
    'Rs. 100'
  ),
  (
    'a3b8d1b6-0b3b-4b1a-9c1a-1a2b3c4d5e6f',
    'Raja Bazaar deep dive',
    'Rawalpindi',
    'Raja Bazaar',
    'culture',
    'Explore on foot. Find one item older than 50 years and document where you found it.',
    3,
    120,
    '2 hrs',
    'Rs. 500'
  ),
  (
    'b4c9e2c7-1c4c-5c2b-ac2b-2b3c4d5e6f7a',
    'Learn to fly a patang',
    'Lahore',
    'Any open ground',
    'skill',
    'Get a kite in the air and keep it there for at least 5 minutes. A friend can teach you.',
    1,
    50,
    '1 hr',
    'Rs. 50–150'
  ),
  (
    '4192bff0-e1e0-43ce-a4db-912808c32493',
    'Park clean-up crew',
    'Quetta',
    'Ayub National Park',
    'community',
    'Spend 45 minutes picking up litter with at least one other person. Before/after photo.',
    2,
    90,
    '45 min',
    'Rs. 0'
  )
ON CONFLICT (id) DO NOTHING;
