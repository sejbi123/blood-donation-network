CREATE TABLE `adminLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`adminId` int NOT NULL,
	`action` varchar(255) NOT NULL,
	`targetType` varchar(100),
	`targetId` int,
	`details` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `adminLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `bloodInventory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`hospitalId` int NOT NULL,
	`bloodGroup` enum('O+','O-','A+','A-','B+','B-','AB+','AB-') NOT NULL,
	`unitsAvailable` int DEFAULT 0,
	`unitsMinimum` int DEFAULT 5,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bloodInventory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `donations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`donorId` int NOT NULL,
	`emergencyRequestId` int,
	`hospitalId` int NOT NULL,
	`bloodGroup` enum('O+','O-','A+','A-','B+','B-','AB+','AB-') NOT NULL,
	`unitsCollected` int NOT NULL,
	`status` enum('scheduled','completed','cancelled') DEFAULT 'scheduled',
	`donationDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `donations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `donors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`bloodGroup` enum('O+','O-','A+','A-','B+','B-','AB+','AB-') NOT NULL,
	`isAvailable` boolean DEFAULT true,
	`lastDonationDate` timestamp,
	`latitude` decimal(10,8),
	`longitude` decimal(11,8),
	`medicalEligibility` json,
	`totalDonations` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `donors_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `emergencyRequests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`patientId` int NOT NULL,
	`hospitalId` int NOT NULL,
	`bloodGroup` enum('O+','O-','A+','A-','B+','B-','AB+','AB-') NOT NULL,
	`unitsNeeded` int NOT NULL,
	`urgencyLevel` enum('low','medium','high','critical') NOT NULL,
	`status` enum('pending','approved','in_progress','completed','cancelled') DEFAULT 'pending',
	`latitude` decimal(10,8),
	`longitude` decimal(11,8),
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `emergencyRequests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `hospitals` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`hospitalName` varchar(255) NOT NULL,
	`address` text,
	`latitude` decimal(10,8),
	`longitude` decimal(11,8),
	`contactPerson` varchar(255),
	`emergencyHotline` varchar(20),
	`isApproved` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `hospitals_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`senderId` int NOT NULL,
	`recipientId` int NOT NULL,
	`content` text NOT NULL,
	`isRead` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`message` text,
	`type` enum('emergency','donation','request','system') NOT NULL,
	`isRead` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `patients` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`bloodGroup` enum('O+','O-','A+','A-','B+','B-','AB+','AB-') NOT NULL,
	`medicalHistory` text,
	`allergies` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `patients_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`reportType` varchar(100) NOT NULL,
	`generatedBy` int NOT NULL,
	`data` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `reports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('donor','hospital','patient','admin') NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `phone` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `isVerified` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `users` ADD `isActive` boolean DEFAULT true;--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_email_unique` UNIQUE(`email`);--> statement-breakpoint
CREATE INDEX `log_adminId_idx` ON `adminLogs` (`adminId`);--> statement-breakpoint
CREATE INDEX `inventory_hospitalId_idx` ON `bloodInventory` (`hospitalId`);--> statement-breakpoint
CREATE INDEX `donation_donorId_idx` ON `donations` (`donorId`);--> statement-breakpoint
CREATE INDEX `donation_hospitalId_idx` ON `donations` (`hospitalId`);--> statement-breakpoint
CREATE INDEX `donor_userId_idx` ON `donors` (`userId`);--> statement-breakpoint
CREATE INDEX `emergency_patientId_idx` ON `emergencyRequests` (`patientId`);--> statement-breakpoint
CREATE INDEX `emergency_hospitalId_idx` ON `emergencyRequests` (`hospitalId`);--> statement-breakpoint
CREATE INDEX `hospital_userId_idx` ON `hospitals` (`userId`);--> statement-breakpoint
CREATE INDEX `message_senderId_idx` ON `messages` (`senderId`);--> statement-breakpoint
CREATE INDEX `message_recipientId_idx` ON `messages` (`recipientId`);--> statement-breakpoint
CREATE INDEX `notification_userId_idx` ON `notifications` (`userId`);--> statement-breakpoint
CREATE INDEX `patient_userId_idx` ON `patients` (`userId`);--> statement-breakpoint
CREATE INDEX `report_generatedBy_idx` ON `reports` (`generatedBy`);