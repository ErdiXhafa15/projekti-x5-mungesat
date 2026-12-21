INSERT INTO klasat (id, emri) VALUES (1,'X-1'),(2,'X-2'),(3,'X-3'),(4,'X-4'),(5,'X-5');
INSERT INTO nxenesit (id,emri,klasa_id) VALUES
(1,'Ardi Drita',1),(2,'Era Lisi',2),(3,'Luan Bora',3),(4,'Nora Mali',4),(5,'Ari Ylli',5);
INSERT INTO lendet (id,emri) VALUES
(1,'Matematikë'),(2,'Gjuhë shqipe'),(3,'TIK'),(4,'Anglisht'),(5,'Fizikë');
INSERT INTO oret (id,klasa_id,lenda_id,data,ora) VALUES
(1,1,1,'2026-12-14',1),(2,2,2,'2026-12-14',2),(3,3,3,'2026-12-15',3),(4,4,4,'2026-12-16',4),(5,5,5,'2026-12-17',5);
INSERT INTO mungesat (id,nxenesi_id,ora_id,statusi) VALUES
(1,1,1,'arsyetuar'),(2,2,2,'paarsyetuar'),(3,3,3,'arsyetuar'),(4,4,4,'paarsyetuar'),(5,5,5,'paarsyetuar');
