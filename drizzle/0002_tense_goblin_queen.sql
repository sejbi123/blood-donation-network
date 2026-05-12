ALTER TABLE `notifications` MODIFY COLUMN `type` enum('emergency','donation','verdict','system') NOT NULL;--> statement-breakpoint
ALTER TABLE `donors` ADD `city` varchar(100);--> statement-breakpoint
ALTER TABLE `donors` ADD `address` text;--> statement-breakpoint
ALTER TABLE `donors` ADD `age` int;--> statement-breakpoint
ALTER TABLE `donors` ADD `weight` decimal(5,2);--> statement-breakpoint
ALTER TABLE `donors` ADD `height` decimal(5,2);--> statement-breakpoint
ALTER TABLE `donors` ADD `gender` enum('male','female','other');--> statement-breakpoint
ALTER TABLE `donors` ADD `hemoglobinLevel` decimal(4,1);--> statement-breakpoint
ALTER TABLE `donors` ADD `bloodPressureSystolic` int;--> statement-breakpoint
ALTER TABLE `donors` ADD `bloodPressureDiastolic` int;--> statement-breakpoint
ALTER TABLE `donors` ADD `hasDiabetes` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `donors` ADD `hasHeartDisease` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `donors` ADD `hasHIV` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `donors` ADD `hasHepatitis` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `donors` ADD `hasMalaria` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `donors` ADD `recentSurgery` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `donors` ADD `recentTattoo` boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE `donors` ADD `currentMedications` text;--> statement-breakpoint
ALTER TABLE `donors` ADD `smokingStatus` enum('never','former','current');--> statement-breakpoint
ALTER TABLE `donors` ADD `alcoholUse` enum('none','occasional','regular');--> statement-breakpoint
ALTER TABLE `donors` ADD `pregnancyStatus` enum('notApplicable','notPregnant','pregnant','recentlyPregnant');--> statement-breakpoint
ALTER TABLE `donors` ADD `donorEligibilityStatus` enum('eligible','ineligible','pendingReview') DEFAULT 'pendingReview';--> statement-breakpoint
ALTER TABLE `donors` ADD `doctorVerdict` text;--> statement-breakpoint
ALTER TABLE `donors` ADD `doctorVerdictAt` timestamp;--> statement-breakpoint
ALTER TABLE `donors` ADD `doctorId` int;--> statement-breakpoint
ALTER TABLE `hospitals` ADD `city` varchar(100);--> statement-breakpoint
ALTER TABLE `hospitals` ADD `phone` varchar(30);--> statement-breakpoint
ALTER TABLE `hospitals` ADD `bloodBankHours` varchar(100);--> statement-breakpoint
ALTER TABLE `hospitals` ADD `emergencyStatus` enum('normal','busy','critical') DEFAULT 'normal';--> statement-breakpoint
ALTER TABLE `notifications` ADD `actionUrl` varchar(255);