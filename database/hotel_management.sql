-- DROP and CREATE DB
DROP DATABASE IF EXISTS hotel_management;
CREATE DATABASE hotel_management;
USE hotel_management;

-- Customer
CREATE TABLE Customer (
    Customer_id INT AUTO_INCREMENT PRIMARY KEY,
    Full_Name VARCHAR(100),
    Email VARCHAR(100),
    Role VARCHAR(45)
);

-- Room
CREATE TABLE Room (
    Room_id INT AUTO_INCREMENT PRIMARY KEY,
    Number INT UNIQUE,
    Type VARCHAR(45),
    Price DECIMAL(10,2),
    Status VARCHAR(45)
);

-- Booking
CREATE TABLE Booking (
    Booking_id INT AUTO_INCREMENT PRIMARY KEY,
    Room_id INT,
    Booking_date DATE,
    Booking_time DATETIME,
    Customer_Customer_id INT,
    FOREIGN KEY (Room_id) REFERENCES Room(Room_id) ON DELETE CASCADE,
    FOREIGN KEY (Customer_Customer_id) REFERENCES Customer(Customer_id) ON DELETE CASCADE
);

-- Staying
CREATE TABLE Staying (
    Staying_Room_id INT AUTO_INCREMENT PRIMARY KEY,
    Room_id INT,
    Booking_id INT,
    Check_in DATETIME,
    Check_out DATETIME,
    Status VARCHAR(45),
    FOREIGN KEY (Room_id) REFERENCES Room(Room_id) ON DELETE CASCADE,
    FOREIGN KEY (Booking_id) REFERENCES Booking(Booking_id) ON DELETE CASCADE
);

-- Junction
CREATE TABLE Staying_has_Room (
    Staying_Room_id INT,
    Room_Room_id INT,
    PRIMARY KEY (Staying_Room_id, Room_Room_id),
    FOREIGN KEY (Staying_Room_id) REFERENCES Staying(Staying_Room_id) ON DELETE CASCADE,
    FOREIGN KEY (Room_Room_id) REFERENCES Room(Room_id) ON DELETE CASCADE
);

-- Seed Customers
INSERT INTO Customer (Full_Name, Email, Role) VALUES
('Fahmida Faiza', 'fahmidafaiza@gmail.com', 'Guest'),
('Sakib Ahmed', 'sakibahmed@gmail.com', 'Guest'),
('Rifat Rizvi', 'rifatrizvi@gmail.com', 'Manager'),
('Ayat Sheikh', 'ayatseikh@gmail.com', 'Guest'),
('Sarah Hossain', 'sarah@gmail.com', 'Guest'),
('Nahid Hossain', 'nahidhossain@gmail.com', 'Guest'),
('Raihana Afrose', 'raihana@gmail.com', 'Guest'),
('Fahmid Supto', 'fahmodsupto@gmail.com', 'Guest'),
('Sanjida Islam', 'sanjidaislam@gmail.com', 'Guest'),
('Arpita Poddar', 'arpita@gmail.com', 'Guest');

SELECT * FROM Customer;

-- Seed Rooms
INSERT INTO Room (Number, Type, Price, Status) VALUES
(101, 'Single', 50.00, 'Available'),
(102, 'Double', 75.00, 'Available'),
(103, 'Suite', 120.00, 'Available'),
(104, 'Single', 55.00, 'Available'),
(105, 'Double', 80.00, 'Available'),
(106, 'Suite', 150.00, 'Available'),
(107, 'Single', 60.00, 'Available'),
(108, 'Double', 85.00, 'Available'),
(109, 'Suite', 130.00, 'Available'),
(110, 'Single', 58.00, 'Available');

SELECT * FROM Room;

-- Seed Bookings (example dates)
INSERT INTO Booking (Room_id, Booking_date, Booking_time, Customer_Customer_id) VALUES
(1, '2025-08-01', '2025-08-01 12:00:00', 1),
(2, '2025-08-02', '2025-08-02 13:00:00', 2),
(3, '2025-08-03', '2025-08-03 14:00:00', 3),
(4, '2025-08-04', '2025-08-04 15:00:00', 4),
(5, '2025-08-05', '2025-08-05 16:00:00', 5),
(6, '2025-08-06', '2025-08-06 17:00:00', 6),
(7, '2025-08-07', '2025-08-07 18:00:00', 7),
(8, '2025-08-08', '2025-08-08 19:00:00', 8),
(9, '2025-08-09', '2025-08-09 20:00:00', 9),
(10, '2025-08-10', '2025-08-10 21:00:00', 10);

SELECT * FROM Booking;

-- Seed Staying
INSERT INTO Staying (Room_id, Booking_id, Check_in, Check_out, Status) VALUES
(1, 1, '2025-08-01 13:00:00', '2025-08-05 11:00:00', 'Checked-out'),
(2, 2, '2025-08-02 14:00:00', '2025-08-06 11:00:00', 'Checked-out'),
(3, 3, '2025-08-03 15:00:00', '2025-08-07 11:00:00', 'Checked-out'),
(4, 4, '2025-08-04 16:00:00', '2025-08-08 11:00:00', 'Checked-out'),
(5, 5, '2025-08-05 17:00:00', '2025-08-09 11:00:00', 'Checked-out'),
(6, 6, '2025-08-06 18:00:00', '2025-08-10 11:00:00', 'Checked-out'),
(7, 7, '2025-08-07 19:00:00', '2025-08-11 11:00:00', 'Checked-out'),
(8, 8, '2025-08-08 20:00:00', '2025-08-12 11:00:00', 'Checked-out'),
(9, 9, '2025-08-09 21:00:00', '2025-08-13 11:00:00', 'Checked-out'),
(10, 10, '2025-08-10 22:00:00', '2025-08-14 11:00:00', 'Checked-out');

SELECT * FROM Staying;

-- Junction
INSERT INTO Staying_has_Room (Staying_Room_id, Room_Room_id) VALUES
(1, 1),
(2, 2),
(3, 3),
(4, 4),
(5, 5),
(6, 6),
(7, 7),
(8, 8),
(9, 9),
(10, 10);

SELECT * FROM Staying_has_Room;

-- Quick verification queries
SELECT COUNT(*) AS total_rooms FROM Room;
SELECT COUNT(*) AS total_customers FROM Customer;
SELECT COUNT(*) AS total_bookings FROM Booking;
SELECT COUNT(*) AS currently_checked_in FROM Staying WHERE Status='Staying' OR (Check_in <= NOW() AND Check_out >= NOW());
