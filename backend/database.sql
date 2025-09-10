-- Employee Management System Database Schema

CREATE DATABASE IF NOT EXISTS employee_management;
USE employee_management;

-- Create employees table
CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    avatar TEXT DEFAULT NULL,  -- Changed from VARCHAR(255) to TEXT
    name VARCHAR(100) NOT NULL,
    employee_id VARCHAR(50) NOT NULL,
    department VARCHAR(50) NOT NULL,
    designation VARCHAR(100) NOT NULL,
    project VARCHAR(100),
    type ENUM('Office', 'Remote', 'Hybrid') NOT NULL,
    status ENUM('Permanent', 'Contract', 'Intern') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO employees (name, employee_id, department, designation, project, type, status)
VALUES 
('Arlene', '671190345', 'Design', 'Design Lead', 'Car Rental', 'Office', 'Permanent'),
('John Doe', '671190346', 'Development', 'Senior Developer', 'E-commerce', 'Remote', 'Permanent');