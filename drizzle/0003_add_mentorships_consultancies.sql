-- Tabela de Mentorias
CREATE TABLE `mentorships` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20),
	`company` varchar(200),
	`companySize` varchar(100),
	`position` varchar(100),
	`challenges` text NOT NULL,
	`objectives` text NOT NULL,
	`preferredSchedule` varchar(100),
	`status` enum('new','contacted','scheduled','in_progress','completed','cancelled') NOT NULL DEFAULT 'new',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `mentorships_id` PRIMARY KEY(`id`)
);

-- Tabela de Consultorias
CREATE TABLE `consultancies` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20),
	`company` varchar(200) NOT NULL,
	`companySize` varchar(100),
	`industry` varchar(100),
	`serviceType` varchar(100) NOT NULL,
	`currentSituation` text NOT NULL,
	`expectedResults` text NOT NULL,
	`timeline` varchar(100),
	`budget` varchar(100),
	`status` enum('new','analyzing','proposal_sent','negotiating','approved','in_progress','completed','cancelled') NOT NULL DEFAULT 'new',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `consultancies_id` PRIMARY KEY(`id`)
);
