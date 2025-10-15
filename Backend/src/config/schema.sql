USE risk_care;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(50) NOT NULL,
    phone VARCHAR(50) NOT NULL
)

CREATE TABLE vehicle_info (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vehicle_total INT NOT NULL,
    vehicle_location VARCHAR(20) NOT NULL,
    vehicle_location_index INT NOT NULL,
    vehicle_location_city VARCHAR(100) NOT NULL,
    vehicle_driver_num INT NOT NULL,
    vehicle_year YEAR NOT NULL,
    vicc_code VARCHAR(20) NOT NULL,
    ext_vicc VARCHAR(20) NOT NULL,
    vehicle_model VARCHAR(100) NOT NULL,
    vehicle_make VARCHAR(100) NOT NULL,
    primary_use VARCHAR(50) NOT NULL,
    is_leased ENUM('Y','N') NOT NULL DEFAULT 'N',
    annual_distance_day INT,
    annual_distance_year INT,
    vehicle_parkLocation VARCHAR(50),
    acquired_month TINYINT,
    acquired_year YEAR,
    comprehensive_coverage ENUM('Yes','No') NOT NULL DEFAULT 'No',
    collision_coverage ENUM('Yes','No') NOT NULL DEFAULT 'No'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE driver_info (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    marital_status VARCHAR(20),               -- e.g. 'Single', 'Married'
    occupational_status VARCHAR(50),          -- e.g. 'Employed', 'Student'
    dob_month TINYINT,                        -- 1–12
    dob_day TINYINT,                          -- 1–31
    dob_year YEAR,
    gender ENUM('M','F','Other') NOT NULL,
    license_class VARCHAR(10),                -- e.g. 'G', 'G2', 'M'
    age_numb INT,                             -- driver’s age
    full_license_month TINYINT,               -- 1–12
    full_license_year YEAR,
    has_foreign_license ENUM('Yes','No') DEFAULT 'No',
    first_insured_year YEAR,
    time_with_insurer INT,                    -- years
    num_suspensions INT DEFAULT 0,
    suspension_reasons TEXT,                  -- free-text reasons
    licence_suspension_date TINYINT,          -- day of suspension (if tracked)
    licence_suspension_year YEAR,
    num_accidents INT DEFAULT 0,
    accidents TEXT,                           -- details of accidents
    num_tickets INT DEFAULT 0,
    tickets TEXT,                             -- details of tickets
    policy_start_month TINYINT,
    policy_start_year YEAR
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


CREATE TABLE vehicle_discount (
    id INT AUTO_INCREMENT PRIMARY KEY,
    home_owner_type VARCHAR(50),              -- e.g. 'Owner', 'Renter'
    tenant_insurance ENUM('Yes','No') DEFAULT 'No',
    caa_member ENUM('Yes','No') DEFAULT 'No',
    telematics_discount ENUM('Yes','No') DEFAULT 'No',
    group_discount VARCHAR(50)
    email VARCHAR(100),
    phone VARCHAR(50)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE faq(
    id INT AUTO_INCREMENT PRIMARY KEY,
    question VARCHAR(250) ,
	answer VARCHAR(250),

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE vehicle_link (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vehicle_id INT NOT NULL,
    driver_id INT NOT NULL,
    discount_id INT NULL,
    FOREIGN KEY (vehicle_id) REFERENCES vehicle_info(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (driver_id) REFERENCES driver_info(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (discount_id) REFERENCES vehicle_discount(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


CREATE TABLE ratebridge_results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quote_guid VARCHAR(100) ,       -- unique identifier for quote
    carrier_code VARCHAR(50) ,      -- short code for carrier
    carrier_name VARCHAR(100) ,     -- full name of carrier
    quote_info_id VARCHAR(100) ,             -- can reference another table later
    vehicles JSON,                          -- vehicle data (stored as JSON/text)
    drivers JSON,                           -- driver data (stored as JSON/text)
    vehlink JSON,                           -- vehicle-driver link data
    term_requested VARCHAR(50),             -- e.g. '12 Months'
    contract_number VARCHAR(100)            -- policy/contract identifier
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
