-- SRMS database dump (simple)
CREATE DATABASE IF NOT EXISTS SRMS;
USE SRMS;

CREATE TABLE IF NOT EXISTS Customer (
  customerNumber INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  telephone VARCHAR(20),
  address VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS Product (
  productCode VARCHAR(50) PRIMARY KEY,
  productName VARCHAR(255) NOT NULL,
  quantitySold INT DEFAULT 0,
  unitPrice DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS Sale (
  invoiceNumber INT AUTO_INCREMENT PRIMARY KEY,
  customerNumber INT,
  productCode VARCHAR(50),
  salesDate DATE,
  paymentMethod VARCHAR(50),
  quantity INT,
  totalAmountPaid DECIMAL(12,2),
  FOREIGN KEY (customerNumber) REFERENCES Customer(customerNumber) ON DELETE SET NULL,
  FOREIGN KEY (productCode) REFERENCES Product(productCode) ON DELETE SET NULL
);

-- Simple user table
CREATE TABLE IF NOT EXISTS UserAccount (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  passwordHash VARCHAR(255) NOT NULL
);

INSERT IGNORE INTO UserAccount (username, passwordHash) VALUES
('admin', '$2a$08$5.59lIKLdeCLm.4UENT9juwnY6jIeKtJBuk/qRe1sNLR4/9HDSTqy');
