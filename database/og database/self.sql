-- Corrected SQL schema with primary and foreign keys
CREATE DATABASE IF NOT EXISTS self_sovereign;
USE self_sovereign;

-- Admin Table (username as PK)
CREATE TABLE sw_admin (
  username VARCHAR(20) NOT NULL,
  password VARCHAR(20) NOT NULL,
  PRIMARY KEY (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

INSERT INTO sw_admin (username, password) VALUES ('admin', 'admin');

-- User Registration Table (id as PK)
CREATE TABLE sw_user_register (
  id INT NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  gender VARCHAR(20) NOT NULL,
  dob VARCHAR(20) NOT NULL,
  aadhar VARCHAR(20) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  email VARCHAR(100) NOT NULL,
  username VARCHAR(20) NOT NULL,
  password VARCHAR(100) NOT NULL,
  approved_status INT NOT NULL,
  register_date VARCHAR(50) NOT NULL,
  otp VARCHAR(20) NOT NULL,
  upi_code VARCHAR(100) NOT NULL,
  middle_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  block_key VARCHAR(20) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- User Profile Table (uid as PK, FK to register)
CREATE TABLE sw_user_profile (
  uid INT NOT NULL AUTO_INCREMENT,
  username VARCHAR(20) NOT NULL,
  father VARCHAR(100) NOT NULL,
  mother VARCHAR(100) NOT NULL,
  address VARCHAR(200) NOT NULL,
  taluk VARCHAR(100) NOT NULL,
  district VARCHAR(100) NOT NULL,
  pincode VARCHAR(20) NOT NULL,
  pancard VARCHAR(100) NOT NULL,
  driving VARCHAR(100) NOT NULL,
  voterid VARCHAR(100) NOT NULL,
  bank VARCHAR(100) NOT NULL,
  customername VARCHAR(100) NOT NULL,
  account VARCHAR(100) NOT NULL,
  card VARCHAR(100) NOT NULL,
  gnumber VARCHAR(100) NOT NULL,
  occupation1 VARCHAR(100) NOT NULL,
  occupation2 VARCHAR(100) NOT NULL,
  income1 VARCHAR(100) NOT NULL,
  income2 VARCHAR(100) NOT NULL,
  sslc_school VARCHAR(100) NOT NULL,
  sslc_mark VARCHAR(100) NOT NULL,
  sslc_year VARCHAR(100) NOT NULL,
  hsc_school VARCHAR(100) NOT NULL,
  hsc_mark VARCHAR(100) NOT NULL,
  hsc_year VARCHAR(100) NOT NULL,
  ug_college VARCHAR(100) NOT NULL,
  ug_degree VARCHAR(100) NOT NULL,
  ug_mark VARCHAR(100) NOT NULL,
  ug_year VARCHAR(100) NOT NULL,
  pg_college VARCHAR(100) NOT NULL,
  pg_degree VARCHAR(100) NOT NULL,
  pg_mark VARCHAR(100) NOT NULL,
  pg_year VARCHAR(100) NOT NULL,
  company VARCHAR(100) NOT NULL,
  clocation VARCHAR(100) NOT NULL,
  designation VARCHAR(100) NOT NULL,
  exp_period VARCHAR(100) NOT NULL,
  hdata VARCHAR(200) NOT NULL,
  PRIMARY KEY (uid),
  FOREIGN KEY (username) REFERENCES sw_user_register(username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Website Registration Table (id as PK, FK to register)
CREATE TABLE sw_register_website (
  id INT NOT NULL AUTO_INCREMENT,
  username VARCHAR(20) NOT NULL,
  web_url VARCHAR(200) NOT NULL,
  web_status VARCHAR(20) NOT NULL,
  web_username VARCHAR(50) NOT NULL,
  web_password VARCHAR(50) NOT NULL,
  date_time VARCHAR(30) NOT NULL,
  PRIMARY KEY (id),
  FOREIGN KEY (username) REFERENCES sw_user_register(username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Web Service Table (id as PK)
CREATE TABLE sw_webservice (
  id INT NOT NULL AUTO_INCREMENT,
  web_url VARCHAR(200) NOT NULL,
  form_data TEXT NOT NULL,
  service_code VARCHAR(20) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Example seed data
INSERT INTO sw_webservice (web_url, form_data, service_code) VALUES
('http://19hourit.com/register.php',
 'name,gender,dob,aadhar,mobile,email,address,district,pincode,ug_college,ug_degree,ug_mark,ug_year,pg_college,pg_degree,pg_mark,pg_year',
 '12453931'),
('https://gamingzone.in.net/register.php',
 'name,mobile,email,address,district,pincode,bank,customername,account,card,gnumber',
 '22448831');
