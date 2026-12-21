-- MySQL 8.0.16+ / MariaDB me CHECK aktiv; ekzekuto në databazë të zbrazët.
CREATE TABLE klasat (
  id INT PRIMARY KEY AUTO_INCREMENT,
  emri VARCHAR(20) NOT NULL UNIQUE
);
CREATE TABLE nxenesit (
  id INT PRIMARY KEY AUTO_INCREMENT,
  emri VARCHAR(80) NOT NULL,
  klasa_id INT NOT NULL,
  FOREIGN KEY (klasa_id) REFERENCES klasat(id)
);
CREATE TABLE lendet (
  id INT PRIMARY KEY AUTO_INCREMENT,
  emri VARCHAR(60) NOT NULL UNIQUE
);
CREATE TABLE oret (
  id INT PRIMARY KEY AUTO_INCREMENT,
  klasa_id INT NOT NULL,
  lenda_id INT NOT NULL,
  data DATE NOT NULL,
  ora INT NOT NULL CHECK (ora BETWEEN 1 AND 8),
  UNIQUE (klasa_id, data, ora),
  FOREIGN KEY (klasa_id) REFERENCES klasat(id),
  FOREIGN KEY (lenda_id) REFERENCES lendet(id)
);
CREATE TABLE mungesat (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nxenesi_id INT NOT NULL,
  ora_id INT NOT NULL,
  statusi VARCHAR(15) NOT NULL DEFAULT 'paarsyetuar' CHECK (statusi IN ('arsyetuar','paarsyetuar')),
  UNIQUE (nxenesi_id, ora_id),
  FOREIGN KEY (nxenesi_id) REFERENCES nxenesit(id),
  FOREIGN KEY (ora_id) REFERENCES oret(id)
);
