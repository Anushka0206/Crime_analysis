-- Run this in pgAdmin Query Tool

CREATE TABLE Location (
    location_id SERIAL PRIMARY KEY,
    address VARCHAR(255),
    neighborhood VARCHAR(100),
    zone_classification VARCHAR(50),
    latitude DECIMAL(9,6),
    longitude DECIMAL(9,6)
);

CREATE TABLE Category (
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(100),
    description TEXT
);

CREATE TABLE PoliceStation (
    station_id SERIAL PRIMARY KEY,
    station_name VARCHAR(100),
    address VARCHAR(255),
    contact VARCHAR(50)
);

CREATE TABLE Crime (
    crime_id SERIAL PRIMARY KEY ,
    crime_type VARCHAR(100),
    date DATE,
    time TIME,
    description TEXT,
    severity VARCHAR(50),
    location_id INT REFERENCES Location(location_id),
    category_id INT REFERENCES Category(category_id)
);

CREATE TABLE Officer (
    officer_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    rank VARCHAR(50),
    badge_number VARCHAR(50),
    contact VARCHAR(50),
    station_id INT REFERENCES PoliceStation(station_id)
);

CREATE TABLE Assignment (
    assignment_id SERIAL PRIMARY KEY,
    crime_id INT REFERENCES Crime(crime_id),
    officer_id INT REFERENCES Officer(officer_id),
    assigned_date DATE,
    status VARCHAR(50)
);

CREATE TABLE Suspect (
    suspect_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    gender VARCHAR(10),
    age INT,
    contact VARCHAR(50),
    criminal_history TEXT
);

CREATE TABLE Victim (
    victim_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    gender VARCHAR(10),
    age INT,
    contact VARCHAR(50)
);

CREATE TABLE Witness (
    witness_id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    contact VARCHAR(50),
    statement_summary TEXT
);

CREATE TABLE Law (
    law_id SERIAL PRIMARY KEY,
    section_number VARCHAR(50),
    description TEXT
);

CREATE TABLE Crime_Suspect (
    crime_id INT REFERENCES Crime(crime_id),
    suspect_id INT REFERENCES Suspect(suspect_id),
    PRIMARY KEY (crime_id, suspect_id)
);

CREATE TABLE Crime_Victim (
    crime_id INT REFERENCES Crime(crime_id),
    victim_id INT REFERENCES Victim(victim_id),
    PRIMARY KEY (crime_id, victim_id)
);

CREATE TABLE Crime_Witness (
    crime_id INT REFERENCES Crime(crime_id),
    witness_id INT REFERENCES Witness(witness_id),
    PRIMARY KEY (crime_id, witness_id)
);

CREATE TABLE Crime_Law (
    crime_id INT REFERENCES Crime(crime_id),
    law_id INT REFERENCES Law(law_id),
    PRIMARY KEY (crime_id, law_id)
);

-- Sample Data
INSERT INTO Location VALUES (1,'MG Road','Central','Commercial',22.7196,75.8577);
INSERT INTO Location VALUES (2,'Vijay Nagar','West','Residential',22.7534,75.8937);
INSERT INTO Location VALUES (3,'Rajwada','Old City','Heritage',22.7164,75.8573);

INSERT INTO Category VALUES (1,'Property Crime','Related to theft and property damage');
INSERT INTO Category VALUES (2,'Violent Crime','Assault, murder, bodily harm');
INSERT INTO Category VALUES (3,'Cybercrime','Online fraud, hacking, identity theft');

INSERT INTO PoliceStation VALUES (1,'Central Station','MG Road','0731-2345678');
INSERT INTO PoliceStation VALUES (2,'Vijay Nagar Station','Vijay Nagar','0731-3456789');

INSERT INTO Crime VALUES (1,'Theft','2026-03-20','14:30:00','Mobile phone stolen at market','Medium',1,1);
INSERT INTO Crime VALUES (2,'Assault','2026-03-22','21:00:00','Bar fight near Rajwada','High',3,2);
INSERT INTO Crime VALUES (3,'Online Fraud','2026-04-01','10:00:00','UPI fraud of Rs 50,000','Low',2,3);

INSERT INTO Officer VALUES (1,'Rahul Sharma','Inspector','B123','9999999999',1);
INSERT INTO Officer VALUES (2,'Priya Meena','Sub-Inspector','B456','8888888888',1);
INSERT INTO Officer VALUES (3,'Anil Verma','Inspector','B789','7777777777',2);

INSERT INTO Assignment VALUES (1,1,1,'2026-03-21','Active');
INSERT INTO Assignment VALUES (2,2,2,'2026-03-23','Active');
INSERT INTO Assignment VALUES (3,3,3,'2026-04-02','Pending');

INSERT INTO Suspect VALUES (1,'Ravi Kumar','Male',28,'9876543210','Previous theft case 2024');
INSERT INTO Suspect VALUES (2,'Unknown','Male',NULL,NULL,'None');

INSERT INTO Victim VALUES (1,'Amit Patel','Male',35,'9123456789');
INSERT INTO Victim VALUES (2,'Sunita Devi','Female',42,'9234567890');

INSERT INTO Witness VALUES (1,'Ramesh Gupta','9345678901','Saw suspect running from the scene');

INSERT INTO Law VALUES (1,'IPC 379','Punishment for theft - up to 3 years');
INSERT INTO Law VALUES (2,'IPC 323','Punishment for voluntarily causing hurt');
INSERT INTO Law VALUES (3,'IT Act 66C','Identity theft and fraud online');

INSERT INTO Crime_Suspect VALUES (1,1);
INSERT INTO Crime_Suspect VALUES (2,2);
INSERT INTO Crime_Victim VALUES (1,1);
INSERT INTO Crime_Victim VALUES (2,2);
INSERT INTO Crime_Witness VALUES (1,1);
INSERT INTO Crime_Law VALUES (1,1);
INSERT INTO Crime_Law VALUES (2,2);
INSERT INTO Crime_Law VALUES (3,3);

-- Explicit INSERTs above do not advance SERIAL sequences; without this, the next
-- INSERT (e.g. from the app) can reuse id 1 and fail with duplicate key.
SELECT setval(pg_get_serial_sequence('location', 'location_id'), (SELECT COALESCE(MAX(location_id), 1) FROM location));
SELECT setval(pg_get_serial_sequence('category', 'category_id'), (SELECT COALESCE(MAX(category_id), 1) FROM category));
SELECT setval(pg_get_serial_sequence('policestation', 'station_id'), (SELECT COALESCE(MAX(station_id), 1) FROM policestation));
SELECT setval(pg_get_serial_sequence('crime', 'crime_id'), (SELECT COALESCE(MAX(crime_id), 1) FROM crime));
SELECT setval(pg_get_serial_sequence('officer', 'officer_id'), (SELECT COALESCE(MAX(officer_id), 1) FROM officer));
SELECT setval(pg_get_serial_sequence('assignment', 'assignment_id'), (SELECT COALESCE(MAX(assignment_id), 1) FROM assignment));
SELECT setval(pg_get_serial_sequence('suspect', 'suspect_id'), (SELECT COALESCE(MAX(suspect_id), 1) FROM suspect));
SELECT setval(pg_get_serial_sequence('victim', 'victim_id'), (SELECT COALESCE(MAX(victim_id), 1) FROM victim));
SELECT setval(pg_get_serial_sequence('witness', 'witness_id'), (SELECT COALESCE(MAX(witness_id), 1) FROM witness));
SELECT setval(pg_get_serial_sequence('law', 'law_id'), (SELECT COALESCE(MAX(law_id), 1) FROM law));