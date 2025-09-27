CREATE TABLE `adnan` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`age` integer NOT NULL,
	`completed` integer DEFAULT false NOT NULL,
	`score` real DEFAULT 0,
	`city` text DEFAULT 'Unknown',
	`country` text DEFAULT 'Unknown',
	`notes` text DEFAULT '',
	`priority` integer DEFAULT 0,
	`status` text DEFAULT 'pending'
);
