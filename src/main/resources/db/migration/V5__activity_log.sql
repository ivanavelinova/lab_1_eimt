CREATE TABLE activity_log (
                              id BIGSERIAL PRIMARY KEY,
                              book_name VARCHAR(200),
                              event_time TIMESTAMP,
                              event_type VARCHAR(50)
);