-- schema.sql
-- Note: spring.jpa.hibernate.ddl-auto=update is used, so Spring Boot will automatically create tables based on entities.
-- The following SQL is for reference based on the user's requirements.

CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    age INT,
    height DOUBLE,
    weight DOUBLE
);

CREATE TABLE IF NOT EXISTS workouts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    workout_type VARCHAR(100),
    duration INT,
    calories_burned INT,
    workout_date DATE
);

CREATE TABLE IF NOT EXISTS goals (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    goal_type VARCHAR(100),
    target_value DOUBLE,
    current_value DOUBLE,
    start_date DATE,
    end_date DATE
);

CREATE TABLE IF NOT EXISTS water_intake (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    amount_ml INT,
    intake_date DATE
);
