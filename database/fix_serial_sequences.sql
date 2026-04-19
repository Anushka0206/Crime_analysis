-- Run once in pgAdmin (or psql) if you already created the DB from an older init.sql
-- and get "duplicate key value violates unique constraint" on *_pkey when adding rows.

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
