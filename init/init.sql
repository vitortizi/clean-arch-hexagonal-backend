create extension if not exists "uuid-ossp";

create table users (
  id uuid primary key,
  name varchar(255) NOT NULL,
  email varchar(255) NOT NULL,
  password varchar(255) NOT NULL
);