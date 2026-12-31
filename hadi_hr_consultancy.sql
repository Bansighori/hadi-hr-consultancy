-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Generation Time: Dec 31, 2026 at 08:22 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hadi_hr_consultancy`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin_activity_logs`
--

CREATE TABLE `admin_activity_logs` (
  `id` int(11) NOT NULL,
  `admin_id` int(11) DEFAULT NULL,
  `action` varchar(100) NOT NULL,
  `module` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admin_activity_logs`
--

INSERT INTO `admin_activity_logs` (`id`, `admin_id`, `action`, `module`, `description`, `ip_address`, `created_at`) VALUES
(1, NULL, 'Created', 'Job Management', 'A new job vacancy was created', '127.0.0.1', '2026-12-23 05:28:40'),
(2, 1, 'Created', 'Job Management', 'A new job vacancy was created', '127.0.0.1', '2026-12-23 07:10:32');

-- --------------------------------------------------------

--
-- Table structure for table `admin_password_resets`
--

CREATE TABLE `admin_password_resets` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `admin_id` bigint(20) UNSIGNED NOT NULL,
  `token_hash` char(64) NOT NULL,
  `expires_at` datetime NOT NULL,
  `used_at` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admin_password_resets`
--

INSERT INTO `admin_password_resets` (`id`, `admin_id`, `token_hash`, `expires_at`, `used_at`, `created_at`) VALUES
(1, 1, '1d094dad2ca4d13753e8d32ef6cadd86837a0509e55661d932f24a07d193bb7a', '2026-12-24 11:59:23', '2026-12-24 11:39:25', '2026-12-24 06:09:23'),
(2, 1, 'cfe48c4938ddaec9bd7b5eb5dbb580cc98e8b5d1f8e3ef931b20abf2fe665253', '2026-12-24 12:00:01', '2026-12-24 11:40:03', '2026-12-24 06:10:01'),
(3, 1, '8ca1780dc0b8c45d33a214e3cc2b9a9e30d68c78084391d71a2da5d9b19c024d', '2026-12-24 12:15:28', '2026-12-24 11:59:02', '2026-12-24 06:25:28'),
(4, 1, '9212a87b150bca55d4c63475b0d6fe85f304a66e00b7f35fe748e1872df7457d', '2026-12-25 19:05:27', '2026-12-25 18:47:13', '2026-12-25 13:15:27');

-- --------------------------------------------------------

--
-- Table structure for table `admin_users`
--

CREATE TABLE `admin_users` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admin_users`
--

INSERT INTO `admin_users` (`id`, `name`, `email`, `password_hash`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Hadi Consultancy', 'bansighori04@gmail.com', '$2b$12$6JByWJpLUxFe4GKkj4wZuukCGCHMniAbNKnU5pWaIwYhx9RwKjzJe', 1, '2026-12-15 06:43:45', '2026-12-25 13:17:13');

-- --------------------------------------------------------

--
-- Table structure for table `candidates`
--

CREATE TABLE `candidates` (
  `id` int(11) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `whatsapp_number` varchar(30) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `applied_job_id` int(11) DEFAULT NULL,
  `stage` enum('New','Shortlisted','Interview scheduled','Interview completed','Selected','Hired','Rejected','Active','Inactive') DEFAULT 'New',
  `resume_path` varchar(255) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `assigned_staff_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` timestamp NULL DEFAULT NULL,
  `nationality` varchar(255) DEFAULT NULL,
  `preferred_destination` varchar(255) DEFAULT NULL,
  `preferred_category` varchar(255) DEFAULT NULL,
  `experience` text DEFAULT NULL,
  `skills` text DEFAULT NULL,
  `education` text DEFAULT NULL,
  `follow_up_on` date DEFAULT NULL,
  `origin` varchar(255) DEFAULT NULL,
  `employee_enquiry_id` int(11) DEFAULT NULL,
  `employer_enquiry_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `candidates`
--

INSERT INTO `candidates` (`id`, `full_name`, `email`, `phone`, `whatsapp_number`, `country`, `city`, `applied_job_id`, `stage`, `resume_path`, `notes`, `assigned_staff_id`, `created_at`, `updated_at`, `deleted_at`, `nationality`, `preferred_destination`, `preferred_category`, `experience`, `skills`, `education`, `follow_up_on`, `origin`, `employee_enquiry_id`, `employer_enquiry_id`) VALUES
(1, 'Rahul Patel', 'rahul@example.com', '9876543210', '9876543210', 'India', 'Surat', NULL, 'Interview scheduled', NULL, 'Candidate shortlisted after initial screening.', 1, '2026-12-15 10:03:26', '2026-12-18 07:58:43', '2026-12-18 07:58:43', 'Indian', 'UAE', 'IT', '3 Years', 'React, Node.js, MySQL, Express.js', 'Bachelor\'s Degree', NULL, 'Website', NULL, NULL),
(2, 'Ved Lathiya', 'vedlathiya54@gmail.com', '9876543210', NULL, NULL, 'UAE', 1, 'New', '/uploads/resumes/resume-1797574382326-691473587.pdf', NULL, NULL, '2026-12-18 06:13:02', '2026-12-18 06:13:02', NULL, NULL, NULL, NULL, '1-3 years', NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `company_details`
--

CREATE TABLE `company_details` (
  `id` int(11) NOT NULL,
  `company_name` varchar(200) NOT NULL DEFAULT 'HADI HR CONSULTANCY',
  `tagline_en` varchar(255) DEFAULT 'YOUR SUCCESS • OUR PRIORITY',
  `tagline_ar` varchar(255) DEFAULT 'نجاحكم • أولويتنا',
  `description_en` text DEFAULT NULL,
  `description_ar` text DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `website` varchar(255) DEFAULT NULL,
  `address_en` text DEFAULT NULL,
  `address_ar` text DEFAULT NULL,
  `google_maps_url` text DEFAULT NULL,
  `working_hours_en` text DEFAULT NULL,
  `working_hours_ar` text DEFAULT NULL,
  `linkedin_url` varchar(500) DEFAULT NULL,
  `facebook_url` varchar(500) DEFAULT NULL,
  `instagram_url` varchar(500) DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `company_details`
--

INSERT INTO `company_details` (`id`, `company_name`, `tagline_en`, `tagline_ar`, `description_en`, `description_ar`, `email`, `website`, `address_en`, `address_ar`, `google_maps_url`, `working_hours_en`, `working_hours_ar`, `linkedin_url`, `facebook_url`, `instagram_url`, `updated_at`) VALUES
(1, 'Hadi HR Consultancy', '', 'نجاحكم • أولويتنا', NULL, NULL, 'hadi@hadiconsultancy.com', 'https://hadiconsultancy.com/', 'United Arab Emirates', 'al\'iimarat alearabiat almutahida', 'https://www.google.com/maps/place/Mota+Varachha+Lake/@21.2420817,72.8775951,17z/data=!4m10!1m2!2m1!1smota+varachha+talav!3m6!1s0x3be04f4f2317bb91:0x84b1dc1be67a2779!8m2!3d21.2420817!4d72.8821012!15sChNtb3RhIHZhcmFjaGhhIHRhbGF2kgEEbGFrZeABAA!16s%2Fg%2F1thnm7bm?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D', '9', '9', NULL, NULL, NULL, '2026-12-22 05:46:08');

-- --------------------------------------------------------

--
-- Table structure for table `company_settings`
--

CREATE TABLE `company_settings` (
  `id` int(11) NOT NULL,
  `company_name` varchar(200) DEFAULT NULL,
  `tagline` varchar(255) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `whatsapp` varchar(30) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `logo_path` varchar(255) DEFAULT NULL,
  `website` varchar(255) DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `company_whatsapp_numbers`
--

CREATE TABLE `company_whatsapp_numbers` (
  `id` int(11) NOT NULL,
  `country` varchar(100) NOT NULL,
  `phone_number` varchar(30) NOT NULL,
  `display_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `company_whatsapp_numbers`
--

INSERT INTO `company_whatsapp_numbers` (`id`, `country`, `phone_number`, `display_order`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'UAE', '+971 58 188 5065', 1, 1, '2026-12-16 14:43:11', '2026-12-19 04:30:45'),
(2, 'UAE', '+971 55 581 7588', 2, 1, '2026-12-16 14:43:11', '2026-12-16 14:43:11'),
(3, 'UK', '+44 7537 180382', 3, 1, '2026-12-16 14:43:11', '2026-12-16 14:43:11'),
(4, 'India', '+91 86866 08661', 4, 1, '2026-12-16 14:43:11', '2026-12-16 14:43:11'),
(5, 'India', '+91 82389 14053', 5, 1, '2026-12-16 14:43:11', '2026-12-19 05:16:12');

-- --------------------------------------------------------

--
-- Table structure for table `employee_enquiries`
--

CREATE TABLE `employee_enquiries` (
  `id` int(11) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `whatsapp_number` varchar(30) DEFAULT NULL,
  `calling_number` varchar(30) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `service` varchar(150) DEFAULT NULL,
  `inquiry_type` enum('Contact','Recruitment','Visa Consultancy') DEFAULT 'Contact',
  `source` enum('Website','Personal') DEFAULT 'Website',
  `job_status` enum('New','Connected','Follow-up','Converted','Rejected') DEFAULT 'New',
  `message` text DEFAULT NULL,
  `assigned_staff_id` int(11) DEFAULT NULL,
  `follow_up_date` date DEFAULT NULL,
  `internal_notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` timestamp NULL DEFAULT NULL,
  `current_location` varchar(255) DEFAULT NULL,
  `preferred_job` varchar(255) DEFAULT NULL,
  `experience` varchar(100) DEFAULT NULL,
  `resume_path` varchar(500) DEFAULT NULL,
  `additional_info` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `employee_enquiries`
--

INSERT INTO `employee_enquiries` (`id`, `full_name`, `email`, `whatsapp_number`, `calling_number`, `country`, `service`, `inquiry_type`, `source`, `job_status`, `message`, `assigned_staff_id`, `follow_up_date`, `internal_notes`, `created_at`, `updated_at`, `deleted_at`, `current_location`, `preferred_job`, `experience`, `resume_path`, `additional_info`) VALUES
(9, 'Vidhi Lathiya', 'vidhi8742@gmail.com', NULL, '9820740963', NULL, 'Software developer', 'Recruitment', 'Website', 'New', NULL, NULL, NULL, NULL, '2026-12-21 08:15:05', '2026-12-21 08:15:05', NULL, 'Surat', 'Software developer', 'Less than 1 year', '/uploads/resumes/resume-1797840904944-567108827.pdf', 'i want to apply for a job as a software developer.'),
(10, 'Divya Ghori', 'divyaghori55@gmail.com', NULL, '9174035896', NULL, 'Visa Consultancy', 'Contact', 'Website', 'New', 'For visa Consultancy', NULL, NULL, NULL, '2026-12-21 08:18:33', '2026-12-26 05:35:20', NULL, NULL, NULL, NULL, NULL, 'For visa Consultancy'),
(11, 'Priya Devani', 'priyadevani47@gmail.com', NULL, '9320147852', NULL, 'General Enquiry', 'Contact', 'Website', 'New', 'Hello, I would like to know more about your HR consultancy services. Please share information about your recruitment services, job opportunities and consultation process. I look forward to hearing from your team.', NULL, NULL, NULL, '2026-12-23 08:40:28', '2026-12-26 05:35:20', NULL, NULL, NULL, NULL, NULL, 'Hello, I would like to know more about your HR consultancy services. Please share information about your recruitment services, job opportunities and consultation process. I look forward to hearing from your team.'),
(12, 'Dhvani Joshi', 'dhvanijoshi08@gmail.com', NULL, '+918754968702', 'United Arab Emirates', 'Accountant', 'Recruitment', 'Website', 'New', NULL, NULL, NULL, NULL, '2026-12-26 05:10:17', '2026-12-26 05:10:17', NULL, NULL, 'Accountant', NULL, '/uploads/resumes/resume-1798261816904-126013271.pdf', 'i want to Accountant job.'),
(13, 'Aryan Devani', 'aryand089@gmail.com', NULL, '+919852014785', 'United Arab Emirates', 'UAE Visit Visa', 'Contact', 'Website', 'New', 'I am interested in applying for a UAE Visit Visa. I would like to know about the available visa options, required documents, total fees, processing time, visa validity and duration of stay.', NULL, NULL, NULL, '2026-12-26 05:47:02', '2026-12-26 05:47:02', NULL, NULL, NULL, NULL, NULL, 'I am interested in applying for a UAE Visit Visa. I would like to know about the available visa options, required documents, total fees, processing time, visa validity and duration of stay.'),
(14, 'Shreya Ramani', 'shreya562@gmail.com', NULL, '+918754902145', 'Canada', 'Canada Visit Visa', 'Contact', 'Website', 'New', 'I am interested in applying for a Canada Visitor Visa. I would like to know about the visa requirements, eligibility criteria, required documents, application fees and processing time. Please guide me through the application process and let me know how your consultancy can assist me with the visa application.', NULL, NULL, NULL, '2026-12-26 05:54:36', '2026-12-26 05:54:36', NULL, NULL, NULL, NULL, NULL, 'I am interested in applying for a Canada Visitor Visa. I would like to know about the visa requirements, eligibility criteria, required documents, application fees and processing time. Please guide me through the application process and let me know how your consultancy can assist me with the visa application.');

-- --------------------------------------------------------

--
-- Table structure for table `employer_enquiries`
--

CREATE TABLE `employer_enquiries` (
  `id` int(11) NOT NULL,
  `company_name` varchar(150) NOT NULL,
  `contact_person` varchar(150) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `service` varchar(150) DEFAULT NULL,
  `source` enum('Website','Personal') DEFAULT 'Website',
  `job_status` enum('New','Connected','Follow-up','Converted','Rejected') DEFAULT 'New',
  `message` text DEFAULT NULL,
  `assigned_staff_id` int(11) DEFAULT NULL,
  `follow_up_date` date DEFAULT NULL,
  `internal_notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` timestamp NULL DEFAULT NULL,
  `company_location` varchar(255) DEFAULT NULL,
  `industry` varchar(100) DEFAULT NULL,
  `number_of_positions` int(11) DEFAULT NULL,
  `recruitment_requirements` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `employer_enquiries`
--

INSERT INTO `employer_enquiries` (`id`, `company_name`, `contact_person`, `email`, `phone`, `country`, `service`, `source`, `job_status`, `message`, `assigned_staff_id`, `follow_up_date`, `internal_notes`, `created_at`, `updated_at`, `deleted_at`, `company_location`, `industry`, `number_of_positions`, `recruitment_requirements`) VALUES
(1, 'ABC International Company', 'Rahul Patel', 'hr@example.com', '9876543210', 'United Arab Emirates', 'Recruitment', 'Website', 'Connected', 'We need 20 employees for our Dubai office.', NULL, '2026-12-19', 'Discussed recruitment requirements with the company.', '2026-12-15 07:58:27', '2026-12-16 10:20:33', NULL, NULL, NULL, NULL, NULL),
(3, 'Global Talent Solutions LLC', 'Ahmed Khan', 'ahmed.khan@example.com', '+971501234567', 'Dubai, UAE', 'Recruitment', 'Website', 'New', 'Industry: Construction\nNumber of Positions: 10\nRecruitment Requirements: We are looking for 10 experienced construction workers for our Dubai project. Candidates should have relevant construction experience, good communication skills and the ability to work in a team.', NULL, NULL, NULL, '2026-12-17 08:53:40', '2026-12-23 08:52:38', '2026-12-23 08:52:38', NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` int(11) NOT NULL,
  `job_title` varchar(200) NOT NULL,
  `company_name` varchar(150) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `job_description` text DEFAULT NULL,
  `responsibilities` text DEFAULT NULL,
  `requirements` text DEFAULT NULL,
  `employment_type` varchar(100) DEFAULT NULL,
  `salary` varchar(100) DEFAULT NULL,
  `vacancies` int(11) DEFAULT 1,
  `application_deadline` date DEFAULT NULL,
  `status` enum('Draft','Published','Closed') DEFAULT 'Draft',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `industry` varchar(150) DEFAULT NULL,
  `experience` varchar(100) DEFAULT NULL,
  `education` varchar(150) DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `jobs`
--

INSERT INTO `jobs` (`id`, `job_title`, `company_name`, `country`, `city`, `job_description`, `responsibilities`, `requirements`, `employment_type`, `salary`, `vacancies`, `application_deadline`, `status`, `created_at`, `updated_at`, `industry`, `experience`, `education`, `image_path`, `deleted_at`) VALUES
(1, 'Senior Software Developer', 'HADI HR CONSULTANCY', 'United Arab Emirates', 'Dubai', 'We are seeking a skilled Senior Software Developer to join our IT team in Dubai, UAE. The ideal candidate should have 2–4 years of experience in developing and maintaining web applications using modern technologies such as React.js, Node.js and MySQL. The candidate will be responsible for developing reliable software solutions, building APIs and collaborating with the development team to deliver high-quality applications.', 'Develop and maintain web applications using React and Node.js.\r\nDesign and implement REST APIs using Express.js.\r\nWork with MySQL databases and optimize queries.\r\nIdentify, debug and resolve software issues.\r\nCollaborate with the development team to deliver projects.\r\nWrite clean, reusable and maintainable code.\r\nParticipate in testing and deployment activities.', '- Bachelor\'s degree in Computer Science, Information Technology, or a related field.\r\n- 2–4 years of professional experience in software development.\r\n- Strong knowledge of JavaScript, React.js, Node.js, and Express.js.\r\n- Experience with MySQL database design and management.\r\n- Good understanding of REST APIs and backend development.\r\n- Knowledge of HTML5, CSS3, and responsive web design.\r\n- Familiarity with Git and version control systems.\r\n- Strong problem-solving and debugging skills.\r\n- Ability to work independently and collaboratively within a team.\r\n- Good communication and time-management skills.', 'Full Time', '5000-7000 AED', 3, '2027-01-26', 'Published', '2026-12-15 09:51:31', '2026-12-22 04:57:55', 'IT', '2-4 Years', 'Bachelor\'s Degree', '/uploads/jobs/job-1797915428936-764780783.png', NULL),
(2, 'Digital Marketing Executive', 'HADI HR CONSULTANCY', 'United Arab Emirates', 'Dubai', 'We are seeking a creative and results-driven Digital Marketing Executive to join our client\'s team in Dubai, UAE. The candidate will manage digital marketing campaigns, improve online visibility, and support business growth through effective digital strategies.', 'Manage social media accounts and content calendars.\r\nCreate engaging content for online platforms.\r\nMonitor website traffic and campaign performance.\r\nWork with SEO and paid advertising strategies.\r\nResearch market trends and competitor activities.\r\nPrepare marketing performance reports.', 'Bachelor\'s degree in Marketing, Business, or a related field.\r\n1–3 years of experience in digital marketing.\r\nKnowledge of SEO, social media marketing, and Google Ads.\r\nFamiliarity with Google Analytics and marketing tools.\r\nStrong written and verbal communication skills.\r\nCreative thinking and time-management abilities.', 'Full Time', '3000–4500 AED', 2, '2027-02-28', 'Published', '2026-12-23 07:10:32', '2026-12-23 07:10:32', 'Marketing & Advertising', '1–3 Years', 'Bachelor\'s Degree', '/uploads/jobs/job-1798009832532-144673872.jpeg', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `job_applications`
--

CREATE TABLE `job_applications` (
  `id` int(11) NOT NULL,
  `candidate_id` int(11) NOT NULL,
  `vacancy_id` int(11) DEFAULT NULL,
  `status` varchar(100) NOT NULL DEFAULT 'new',
  `notes` text DEFAULT NULL,
  `staff_member_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `job_applications`
--

INSERT INTO `job_applications` (`id`, `candidate_id`, `vacancy_id`, `status`, `notes`, `staff_member_id`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, NULL, 'under_review', 'Application reviewed by HR. Candidate is under review.', 1, '2026-12-15 10:33:23', '2026-12-15 10:44:17', '2026-12-15 10:44:17'),
(2, 1, 1, 'under_review', NULL, 1, '2026-12-16 12:22:50', '2026-12-21 12:26:51', '2026-12-21 12:26:51'),
(3, 2, 1, 'shortlisted', NULL, NULL, '2026-12-18 06:13:02', '2026-12-19 12:47:03', NULL),
(4, 2, 1, 'new', NULL, 1, '2026-12-18 06:38:38', '2026-12-18 06:38:50', '2026-12-18 06:38:50'),
(5, 2, 1, 'new', NULL, NULL, '2026-12-18 07:06:24', '2026-12-18 07:06:31', '2026-12-18 07:06:31'),
(6, 2, NULL, 'new', NULL, NULL, '2026-12-21 08:57:02', '2026-12-21 08:57:29', '2026-12-21 08:57:29'),
(7, 2, 1, 'new', NULL, NULL, '2026-12-21 09:19:52', '2026-12-21 09:20:06', '2026-12-21 09:20:06');

-- --------------------------------------------------------

--
-- Table structure for table `remarks`
--

CREATE TABLE `remarks` (
  `id` int(11) NOT NULL,
  `remarkable_type` varchar(255) NOT NULL,
  `remarkable_id` int(11) NOT NULL,
  `body` text NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `remarks`
--

INSERT INTO `remarks` (`id`, `remarkable_type`, `remarkable_id`, `body`, `created_at`, `updated_at`) VALUES
(1, 'Candidate', 1, 'Candidate completed the initial screening successfully.', '2026-12-15 10:26:14', '2026-12-15 10:26:14');

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `id` int(11) NOT NULL,
  `title` varchar(200) NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'Published',
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`id`, `title`, `category`, `description`, `image_path`, `status`, `display_order`, `created_at`, `updated_at`) VALUES
(2, 'Management Consultant Services', 'services-recruitment', 'Professional consultancy for UAE employers and candidates, including CV review, candidate registration, vacancy coordination, document guidance and employment process support. Subject to confirmed vacancies and official UAE procedures.', '/uploads/services/service-1797674530872-397634153.png', 'Published', 1, '2026-12-16 13:41:12', '2026-12-26 10:03:56'),
(3, 'Direct Employment in UAE', 'services-recruitment', 'Guidance for UAE employment opportunities, including profile evaluation, CV preparation, vacancy coordination and employment documentation. Hiring depends on employer selection and confirmed vacancies.', '/uploads/services/service-1797674570111-630881209.png', 'Published', 2, '2026-12-19 09:27:02', '2026-12-19 10:02:50'),
(4, 'Direct Employment in Europe', 'services-recruitment', 'Consultancy for European employment opportunities, including profile assessment, employment-route information, document preparation and opportunity coordination. Subject to eligibility and destination-specific regulations.', '/uploads/services/service-1797674550723-923548941.png', 'Published', 3, '2026-12-19 09:27:41', '2026-12-19 10:02:30'),
(5, 'International Recruitment', 'services-recruitment', 'Recruitment support connecting employers with suitable candidates through candidate sourcing, CV screening, profile evaluation and vacancy coordination across supported destinations.', '/uploads/services/service-1797674608429-881286701.jpeg', 'Published', 4, '2026-12-19 09:28:24', '2026-12-19 10:03:28'),
(6, 'UAE Visit Visa', 'services-uae-visa', 'Guidance for UAE visit visa applications, renewals and applicable visa routes, including A2A and B2B enquiries. Support includes document requirements and application procedures, subject to authority approval.', '/uploads/services/service-1797674643882-724616644.png', 'Published', 5, '2026-12-19 09:29:04', '2026-12-19 10:04:03'),
(7, 'Europe / Schengen Visit Visa', 'services-uae-visa', 'Assistance with Schengen visit visa applications, including document checklists, application preparation and travel-purpose guidance. Final decisions rest with the relevant embassy or consulate.', '/uploads/services/service-1797674659796-454604289.png', 'Published', 6, '2026-12-19 09:29:41', '2026-12-19 10:04:19'),
(8, 'USA Visit Visa', 'services-uae-visa', 'Guidance for USA visit visa applications, including eligibility information, supporting documents, application requirements and general interview preparation.', '/uploads/services/service-1797674674276-568610354.png', 'Published', 7, '2026-12-19 09:30:12', '2026-12-19 10:04:34'),
(9, 'Canada Visit Visa', 'services-uae-visa', 'Consultancy for Canada visit visa applications, including application requirements, supporting-document preparation and document review. Final decisions are made by Canadian immigration authorities.', '/uploads/services/service-1797674688337-774418490.png', 'Published', 8, '2026-12-19 09:30:48', '2026-12-19 10:04:48'),
(10, 'Japan Visit Visa', 'services-uae-visa', 'Guidance for Japan visit visa applications, including document requirements, application preparation and travel-purpose information, subject to Japanese authority approval.', '/uploads/services/service-1797674701544-379020001.png', 'Published', 9, '2026-12-19 09:31:41', '2026-12-19 10:05:01'),
(11, 'UK Visit Visa', 'services-uae-visa', 'Assistance with UK visit visa applications, including document checklists, supporting-document preparation and application guidance. Final decisions are made by UK Visas and Immigration.', '/uploads/services/service-1797674715321-587848209.png', 'Published', 10, '2026-12-19 09:32:18', '2026-12-19 10:05:15'),
(12, 'PRO Services', 'services-additional', 'Support for agreed UAE government and company procedures, including documentation guidance, administrative coordination and assistance with relevant formalities.', '/uploads/services/service-1797674736199-52055833.png', 'Published', 11, '2026-12-19 09:33:15', '2026-12-19 10:05:36'),
(13, 'Document Clearance', 'services-additional', 'Document assistance for confirmed services, including paperwork checklists, document review, information verification and clearance coordination where available.', '/uploads/services/service-1797674752140-422049041.png', 'Published', 12, '2026-12-19 09:33:44', '2026-12-19 10:05:52'),
(14, 'UAE Fine Clearance', 'services-additional', 'Assistance with UAE fine enquiries, checking fine information, understanding payment requirements and coordinating follow-up where permitted by the relevant authority.', '/uploads/services/service-1797674768397-128844411.png', 'Published', 13, '2026-12-19 09:34:14', '2026-12-19 10:06:08'),
(15, 'White Passport Assistance', 'services-additional', 'Initial consultancy for white passport-related enquiries, including eligibility information, required-document guidance and clarification of applicable procedures.', '/uploads/services/service-1797674780846-648570885.png', 'Published', 14, '2026-12-19 09:34:46', '2026-12-19 10:06:20');

-- --------------------------------------------------------

--
-- Table structure for table `site_contents`
--

CREATE TABLE `site_contents` (
  `id` int(11) NOT NULL,
  `locale` varchar(10) NOT NULL,
  `key` varchar(255) NOT NULL,
  `body` longtext DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `site_contents`
--

INSERT INTO `site_contents` (`id`, `locale`, `key`, `body`, `created_at`, `updated_at`) VALUES
(1, 'en', 'home.hero_title', 'Building Your Future, Together', '2026-12-16 04:44:01', '2026-12-16 04:46:48'),
(2, 'ar', 'home.hero_title', 'معاً نبني مستقبلك', '2026-12-16 04:59:12', '2026-12-16 05:02:17');

-- --------------------------------------------------------

--
-- Table structure for table `staff`
--

CREATE TABLE `staff` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `designation` varchar(100) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `staff`
--

INSERT INTO `staff` (`id`, `name`, `email`, `phone`, `designation`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Test HR Manager', 'hr.manager@example.com', '9876543210', 'HR Manager', 1, '2026-12-15 10:08:52', '2026-12-15 10:08:52'),
(3, 'Akshar Suhagiya', 'akshar048@gmail.com', '9856010741', 'Project Manager', 1, '2026-12-19 12:44:36', '2026-12-19 12:44:36');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin_activity_logs`
--
ALTER TABLE `admin_activity_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `admin_id` (`admin_id`);

--
-- Indexes for table `admin_password_resets`
--
ALTER TABLE `admin_password_resets`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_reset_token` (`token_hash`),
  ADD KEY `idx_reset_admin` (`admin_id`),
  ADD KEY `idx_reset_expiry` (`expires_at`);

--
-- Indexes for table `admin_users`
--
ALTER TABLE `admin_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `candidates`
--
ALTER TABLE `candidates`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_candidate_employee_enquiry` (`employee_enquiry_id`),
  ADD UNIQUE KEY `uq_candidate_employer_enquiry` (`employer_enquiry_id`),
  ADD KEY `applied_job_id` (`applied_job_id`),
  ADD KEY `assigned_staff_id` (`assigned_staff_id`),
  ADD KEY `idx_candidates_preferred_destination` (`preferred_destination`),
  ADD KEY `idx_candidates_preferred_category` (`preferred_category`),
  ADD KEY `idx_candidates_origin` (`origin`);

--
-- Indexes for table `company_details`
--
ALTER TABLE `company_details`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `company_settings`
--
ALTER TABLE `company_settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `company_whatsapp_numbers`
--
ALTER TABLE `company_whatsapp_numbers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `employee_enquiries`
--
ALTER TABLE `employee_enquiries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_employee_staff` (`assigned_staff_id`);

--
-- Indexes for table `employer_enquiries`
--
ALTER TABLE `employer_enquiries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_employer_staff` (`assigned_staff_id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `job_applications`
--
ALTER TABLE `job_applications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_vacancy_status` (`vacancy_id`,`status`),
  ADD KEY `fk_application_candidate` (`candidate_id`),
  ADD KEY `fk_application_staff` (`staff_member_id`);

--
-- Indexes for table `remarks`
--
ALTER TABLE `remarks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_remarkable` (`remarkable_type`,`remarkable_id`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `site_contents`
--
ALTER TABLE `site_contents`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_locale_key` (`locale`,`key`);

--
-- Indexes for table `staff`
--
ALTER TABLE `staff`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin_activity_logs`
--
ALTER TABLE `admin_activity_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `admin_password_resets`
--
ALTER TABLE `admin_password_resets`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `admin_users`
--
ALTER TABLE `admin_users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `candidates`
--
ALTER TABLE `candidates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `company_settings`
--
ALTER TABLE `company_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `company_whatsapp_numbers`
--
ALTER TABLE `company_whatsapp_numbers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `employee_enquiries`
--
ALTER TABLE `employee_enquiries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `employer_enquiries`
--
ALTER TABLE `employer_enquiries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `job_applications`
--
ALTER TABLE `job_applications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `remarks`
--
ALTER TABLE `remarks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `services`
--
ALTER TABLE `services`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `site_contents`
--
ALTER TABLE `site_contents`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `staff`
--
ALTER TABLE `staff`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `admin_activity_logs`
--
ALTER TABLE `admin_activity_logs`
  ADD CONSTRAINT `admin_activity_logs_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `admin_users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `candidates`
--
ALTER TABLE `candidates`
  ADD CONSTRAINT `candidates_ibfk_1` FOREIGN KEY (`applied_job_id`) REFERENCES `jobs` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `candidates_ibfk_2` FOREIGN KEY (`assigned_staff_id`) REFERENCES `staff` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_candidate_employee_enquiry` FOREIGN KEY (`employee_enquiry_id`) REFERENCES `employee_enquiries` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_candidate_employer_enquiry` FOREIGN KEY (`employer_enquiry_id`) REFERENCES `employer_enquiries` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `employee_enquiries`
--
ALTER TABLE `employee_enquiries`
  ADD CONSTRAINT `fk_employee_staff` FOREIGN KEY (`assigned_staff_id`) REFERENCES `staff` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `employer_enquiries`
--
ALTER TABLE `employer_enquiries`
  ADD CONSTRAINT `fk_employer_staff` FOREIGN KEY (`assigned_staff_id`) REFERENCES `staff` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `job_applications`
--
ALTER TABLE `job_applications`
  ADD CONSTRAINT `fk_application_candidate` FOREIGN KEY (`candidate_id`) REFERENCES `candidates` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_application_staff` FOREIGN KEY (`staff_member_id`) REFERENCES `staff` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_application_vacancy` FOREIGN KEY (`vacancy_id`) REFERENCES `jobs` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
