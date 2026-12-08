-- Seed users. Passwords: lecturer123 (lecturer), student123 (students)
INSERT INTO users (id, name, email, password_hash, role) VALUES
  (1, 'Dr. Lina Hassan', 'lecturer@edutrack.test', '$2b$10$Nf.SZl66dks3cnj4MYW8XeK2KdbtsfshKSiwjoOPZ.dSj5wTFDvRW', 'lecturer'),
  (2, 'Aiman Yusof', 'aiman@edutrack.test', '$2b$10$u.Xks3M7deNUVw22WJvnCO8OAu2xLXE7uCHHzAJpjw276VKosnFIO', 'student'),
  (3, 'Siti Nur', 'siti@edutrack.test', '$2b$10$u.Xks3M7deNUVw22WJvnCO8OAu2xLXE7uCHHzAJpjw276VKosnFIO', 'student'),
  (4, 'Daniel Lee', 'daniel@edutrack.test', '$2b$10$u.Xks3M7deNUVw22WJvnCO8OAu2xLXE7uCHHzAJpjw276VKosnFIO', 'student');

INSERT INTO portfolio_items (user_id, title, description, category, created_at) VALUES
  (2, 'Personal website', 'Static site with HTML and CSS', 'Web', '2026-01-10'),
  (2, 'Inventory app', 'Console inventory tracker in Java', 'Programming', '2026-02-03'),
  (2, 'Network lab report', 'Subnetting and routing lab', 'Networking', '2026-03-15'),
  (3, 'Mobile quiz app', 'Quiz app built with Flutter', 'Mobile', '2026-01-22'),
  (3, 'Database design', 'ERD and SQL for a library system', 'Database', '2026-02-18'),
  (3, 'UX case study', 'Redesign of a booking page', 'Design', '2026-03-30'),
  (4, 'Sorting visualiser', 'JavaScript sorting algorithm demo', 'Programming', '2026-01-30'),
  (4, 'Security audit', 'Basic vulnerability scan report', 'Security', '2026-02-25'),
  (4, 'Team project report', 'Scrum sprint documentation', 'Project', '2026-03-05'),
  (2, 'Capstone proposal', 'Draft proposal for final year project', 'Project', '2026-04-01');

INSERT INTO assessments (item_id, lecturer_id, mark, comment, created_at) VALUES
  (1, 1, 85, 'Clean layout.', '2026-01-20'),
  (4, 1, 78, 'Good start, add tests.', '2026-02-01');
