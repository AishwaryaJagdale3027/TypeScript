CREATE TABLE Category(
	CategoryId int Identity(1,1) primary key,
	CategoryName varchar(50) unique not null
);


CREATE TABLE Courses(
	CourseId int primary key IDENTITY(1,1),
	CourseName varchar(100) not null,
	CourseDesc varchar(500) not null,
	CourseImg varchar(200) not null,
	Price decimal(10,2) not null,
	--InstructorId int References UserDetails(UserID) On Delete Cascade not null
	CategoryId int references Category(CategoryId) on delete cascade not null 
)

drop table Courses;

UPDATE Courses
SET CourseImg = REPLACE(CourseImg, '\', '/');

CREATE TABLE UserType(
	TypeId int identity(1,1) primary key,
	TypeName varchar(50) unique not null
);

UPDATE Courses
SET CourseImg = 'Images/Crm/Sales.jpg'
WHERE CourseId = 20;

UPDATE Courses
SET CourseImg = 'Images/Crm/Services.jpg'
WHERE CourseId = 21;

UPDATE Courses
SET CourseImg = 'Images/Crm/security.webp'
WHERE CourseId = 22;

UPDATE Courses
SET CourseImg = 'Images/Crm/custamization.webp'
WHERE CourseId = 23;

UPDATE Courses
SET CourseImg = 'Images/Nptel/DataAnalysis.jpg'
WHERE CourseId = 24;

UPDATE Courses
SET CourseImg = 'Images/Nptel/Javascript.jpg'
WHERE CourseId = 25;

UPDATE Courses
SET CourseImg = 'Images/Nptel/reactjs.jpg'
WHERE CourseId = 26;

UPDATE Courses
SET CourseImg = 'Images/Nptel/csharpProgramming.jpg'
WHERE CourseId = 27;


UPDATE Courses
SET CourseImg = 'Images/Nptel/csharpProgramming.jpg'
WHERE CourseId = 27;

CREATE TABLE UserDetails(
	UserID int identity(1,1) primary key,
	UserName varchar(50) unique not null,
	UserEmail varchar(100) unique not null,
	UserPassword varchar(50) not null,
	UserConfirmPassword varchar(50) not null,
	TypeId int references UserType(TypeId) on delete cascade not null
);

Create Table Enrollments(
	EnrollId INT Primary Key Identity,
	UserID INT Foreign Key References UserDetails(UserID) On Delete cascade not null,
	CourseId INT Foreign Key References Courses(CourseId) On Delete cascade not null,
	EnrollmentDate DateTime Default GetDate()
);

drop table Enrollments;

Create Table Cart(
	CartId Int Primary Key Identity(1,1),
	CourseId Int References Courses(CourseId) On Delete cascade not null,
	UserID Int References UserDetails(UserID) On Delete cascade not null,
	CartQuantity int not null check(CartQuantity>0),
	Price int not null check(Price>0)
);


create table Bill(
	BillId int identity(1,1) primary key,
	UserID int references UserDetails(UserID) on delete cascade not null
);

create table BillDetails(
	BilDetailsId int identity(1,1) primary key,
	BillId int references Bill(BillId) on delete cascade not null,
	CourseId int references Courses(CourseId) on delete cascade not null,
	BillQty int not null check(BillQty>0),
	BillAmt int not null check(BillAmt>0)
);

INSERT INTO Courses
(CourseName, CourseDesc, CourseImg, Price, CategoryId)
VALUES
('UI/UX Fundamentals',
 'Learn basic UI and UX design principles with real projects',
 'Images/Design/uiuxfundamentals.jpg',
 7000,
 3);

INSERT INTO Courses
(CourseName, CourseDesc, CourseImg, Price, CategoryId)
VALUES
('Figma Masterclass',
 'Complete Figma design course for beginners to advanced level',
 'Images/Design/figma.jpg',
 8500,
 3);

INSERT INTO Courses
(CourseName, CourseDesc, CourseImg, Price, CategoryId)
VALUES
('Adobe XD Design',
 'Create modern mobile and web app interfaces using Adobe XD',
 'Images/Design/adobexd.jpg',
 7500,
 3);

INSERT INTO Courses
(CourseName, CourseDesc, CourseImg, Price, CategoryId)
VALUES
('Web Design Bootcamp',
 'Learn responsive website design using HTML CSS and modern UI concepts',
 'Images/Design/webdesign.jpg',
 9000,
 3);

INSERT INTO Courses
(CourseName, CourseDesc, CourseImg, Price, CategoryId)
VALUES
('UX Research',
 'Understand user behavior wireframes prototypes and usability testing',
 'Images/Design/uxresearch.jpg',
 8000,
 3);


 UPDATE Courses
SET CourseImg='Images/Design/uiux.webp'
WHERE CourseName='UI/UX Fundamentals';

UPDATE Courses
SET CourseImg='Images/Design/adobexd.webp'
WHERE CourseName='Adobe XD Design';

UPDATE Courses
SET CourseImg='Images/Design/figma.jpg'
WHERE CourseName='Figma Masterclass';

UPDATE Courses
SET CourseImg='Images/Design/uxresearch.webp'
WHERE CourseName='UX Research';

-- Run this version instead
ALTER TABLE Courses
ADD InstructorId INT FOREIGN KEY REFERENCES UserDetails(UserID) ON DELETE NO ACTION;
select * from Category;
select * from UserType;
select * from UserDetails;
select * from Courses;
select * from Enrollments;
select * from Bill;
select * from BillDetails;
select * from cart;
