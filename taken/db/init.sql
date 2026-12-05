CREATE TABLE IF NOT EXISTS tasks (
  id     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title  VARCHAR(255) NOT NULL,
  date   DATE         NOT NULL,
  status ENUM('todo', 'done', 'postponed') NOT NULL DEFAULT 'todo',
  PRIMARY KEY (id)
);

INSERT INTO tasks (title, date, status) VALUES
  ('Finish DevOps project', '2027-01-01', 'todo');

