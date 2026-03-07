CREATE TABLE country(
                        id BIGSERIAL  PRIMARY KEY,
                        name VARCHAR(100),
                        continent VARCHAR(100)
);

CREATE TABLE author(
                       id BIGSERIAL  PRIMARY KEY,
                       created_at TIMESTAMP,
                       updated_at TIMESTAMP,
                       name VARCHAR(100),
                       surname VARCHAR(100),
                       country_id BIGINT REFERENCES country(id)
);

CREATE TABLE book(
                     id BIGSERIAL  PRIMARY KEY,
                     created_at TIMESTAMP,
                     updated_at TIMESTAMP,
                     name VARCHAR(200),
                     category VARCHAR(50),
                     author_id BIGINT REFERENCES author(id),
                     state VARCHAR(50),
                     available_copies INT
);