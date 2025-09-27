-- =====================================
-- Seed Data for JobEscape Quiz
-- =====================================

-- Insert quiz
INSERT INTO quizzes (id, title, description, settings)
VALUES (
  'jobescape',
  'JobEscape - onboarding quiz',
  'Primary onboarding + profile quiz for JobEscape',
  json('{}')
);

-- ==============================
-- STEP bar-1
-- ==============================
INSERT INTO steps (id, quiz_id, step_index, title)
VALUES ('bar-1', 'jobescape', 0, 'Bar 1');

INSERT INTO items (id, step_id, item_index, type, data) VALUES
('1', 'bar-1', 0, 'radio', json('{
  "id": "1",
  "type": "radio",
  "text": "What is your main goal?",
  "options": [
    "Get a side-hustle and earn extra +1000$ a month",
    "Quit my 9-5 job and be my own boss",
    "Professional growth",
    "Financial freedom",
    "Travel the world"
  ]
}')),
('2', 'bar-1', 1, 'radio', json('{
  "id": "2",
  "type": "radio",
  "text": "Which one describes you best?",
  "options": [
    "Employed",
    "Unemployed",
    "Student",
    "Self-employed",
    "Other"
  ]
}')),
('3', 'bar-1', 2, 'checkbox', json('{
  "id": "3",
  "type": "checkbox",
  "text": "What challenges are you facing in your current job?",
  "options": [
    "Low salary",
    "Lack of free time",
    "Feeling stuck",
    "Poor work-life balance",
    "Burnout and too much stress",
    "Toxic work culture",
    "No recognition"
  ]
}')),
('4', 'bar-1', 3, 'transition', json('{
  "id": "4",
  "type": "transition",
  "title": "We know how to help you!",
  "description": "120 000 people became AI-experts with us and left their work related struggles in the past!",
  "image": "/trans1.png",
  "hideBars": true
}')),
('5', 'bar-1', 4, 'radio', json('{
  "id": "5",
  "type": "radio",
  "text": "Have you tried earning online before?",
  "options": [
    "Yes, but failed",
    "Yes, successfully",
    "Not yet"
  ]
}'));

-- ==============================
-- STEP bar-2
-- ==============================
INSERT INTO steps (id, quiz_id, step_index, title)
VALUES ('bar-2', 'jobescape_main', 1, 'Bar 2');

INSERT INTO items (id, step_id, item_index, type, data) VALUES
('6', 'bar-2', 0, 'scale', json('{
  "id": "6",
  "type": "scale",
  "text": "On a scale of 1-5, how confident are you with AI tools?",
  "min": 1,
  "max": 5
}')),
('7', 'bar-2', 1, 'yesno', json('{
  "id": "7",
  "type": "yesno",
  "text": "Do you want to work remotely?"
}')),
('8', 'bar-2', 2, 'transition', json('{
  "id": "8",
  "type": "transition",
  "title": "Great!",
  "description": "You’re already one step closer to becoming an AI Pro!",
  "image": "/trans2.png",
  "hideBars": false
}'));

-- ==============================
-- STEP bar-3
-- ==============================
INSERT INTO steps (id, quiz_id, step_index, title)
VALUES ('bar-3', 'jobescape_main', 2, 'Bar 3');

INSERT INTO items (id, step_id, item_index, type, data) VALUES
('9', 'bar-3', 0, 'input', json('{
  "id": "9",
  "type": "input",
  "text": "What is your name?",
  "placeholder": "Enter your name"
}')),
('10', 'bar-3', 1, 'input', json('{
  "id": "10",
  "type": "input",
  "text": "What is your email?",
  "placeholder": "Enter your email"
}')),
('11', 'bar-3', 2, 'transition', json('{
  "id": "11",
  "type": "transition",
  "title": "Almost done!",
  "description": "Just one last step!",
  "image": "/trans3.png",
  "hideBars": true
}'));

-- ==============================
-- STEP bar-4
-- ==============================
INSERT INTO steps (id, quiz_id, step_index, title)
VALUES ('bar-4', 'jobescape_main', 3, 'Bar 4');

INSERT INTO items (id, step_id, item_index, type, data) VALUES
('12', 'bar-4', 0, 'content', json('{
  "id": "12",
  "type": "content",
  "paragraphs": [
    "Thank you for completing the quiz!",
    "Check your email for personalized AI opportunities!"
  ]
}'));
