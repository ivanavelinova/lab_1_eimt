INSERT INTO country(name,continent)
VALUES
    ('USA','North America'),
    ('UK','Europe');

INSERT INTO author(name,surname,country_id,created_at)
VALUES
    ('George','Orwell',2,NOW()),
    ('Mark','Twain',1,NOW());