DROP DATABASE IF EXISTS bd_dareelgusto2;
CREATE DATABASE bd_dareelgusto2 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bd_dareelgusto2;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    rol ENUM('admin','usuario') NOT NULL DEFAULT 'usuario',
    activo TINYINT NOT NULL DEFAULT 1,
    intentos INT NOT NULL DEFAULT 0,
    bloqueado_hasta BIGINT NULL,
    codigo VARCHAR(6) NULL,
    codigo_expira BIGINT NULL
) ENGINE=InnoDB;

CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoria ENUM('diario','especial') NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    imagen MEDIUMTEXT NULL,
    activo TINYINT NOT NULL DEFAULT 1
) ENGINE=InnoDB;

CREATE TABLE accesos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(100) NOT NULL,
    ip VARCHAR(60) NOT NULL,
    evento VARCHAR(20) NOT NULL,
    navegador VARCHAR(100) NOT NULL,
    fecha VARCHAR(19) NOT NULL
) ENGINE=InnoDB;

INSERT INTO productos (nombre, categoria, precio) VALUES
('Pollo dorado', 'diario', 23),
('Albóndigas', 'diario', 20),
('Milanesa de res', 'diario', 23),
('Sopa blanca (caldo de pollo)', 'diario', 18),
('Caldo de res', 'diario', 20),
('Plato paceño', 'especial', 35),
('Fricasé', 'especial', 40),
('Chancho', 'especial', 40),
('Medio picante mixto', 'especial', 38);
