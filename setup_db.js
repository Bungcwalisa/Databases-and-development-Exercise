require('dotenv').config();
const mysql = require('mysql2/promise');

async function setupDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        multipleStatements: true // Enable multiple statements for the schema script
    });

    try {
        console.log('Connected to MySQL server.');

        const schemaSql = `
      DROP SCHEMA IF EXISTS galaxy;
      CREATE SCHEMA galaxy;
      USE galaxy;

      -- Create planets table
      CREATE TABLE planets (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        galaxy VARCHAR(100),
        population BIGINT,
        climate VARCHAR(50),
        has_life BOOLEAN DEFAULT FALSE
      );

      -- Insert data into planets
      INSERT INTO planets (name, galaxy, population, climate, has_life) VALUES
        ('Terra', 'Milky Way', 8000000000, 'Temperate', TRUE),
        ('Ares', 'Milky Way', 1200000, 'Arid', FALSE),
        ('Neptune-X', 'Andromeda', 0, 'Frozen', FALSE),
        ('Zypheron', 'Orion', 450000000, 'Windy', TRUE),
        ('Kronos', 'Pegasus', 90000000, 'Volcanic', FALSE);

      -- Create spaceships table
      CREATE TABLE spaceships (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100),
        model VARCHAR(100),
        capacity INT,
        speed_kmh INT,
        status ENUM('active', 'docked', 'destroyed') DEFAULT 'active'
      );

      -- Insert data into spaceships
      INSERT INTO spaceships (name, model, capacity, speed_kmh, status) VALUES
        ('Star Runner', 'XR-7', 50, 75000, 'active'),
        ('Nova Blade', 'NB-12', 120, 60000, 'docked'),
        ('Void Whisper', 'VW-3', 15, 90000, 'active'),
        ('Iron Comet', 'IC-9', 300, 45000, 'destroyed');
    `;

        console.log('Executing schema and seed script...');
        await connection.query(schemaSql);
        console.log('Database setup complete.');

    } catch (error) {
        console.error('Error setting up database:', error);
    } finally {
        await connection.end();
    }
}

setupDatabase();
