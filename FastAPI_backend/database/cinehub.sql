-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2025. Dec 08. 20:34
-- Kiszolgáló verziója: 10.4.32-MariaDB
-- PHP verzió: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `cinehub`
--

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `account_validate`
--

CREATE TABLE `account_validate` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `is_verified` tinyint(1) NOT NULL,
  `verify_token` varchar(64) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `account_validate`
--

INSERT INTO `account_validate` (`id`, `user_id`, `is_verified`, `verify_token`) VALUES
(6, 13, 1, NULL);

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `activities`
--

CREATE TABLE `activities` (
  `activity_id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `type` enum('comment','favorite','friendship') NOT NULL,
  `target_movie_id` int(11) DEFAULT NULL,
  `target_user_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `activities`
--

INSERT INTO `activities` (`activity_id`, `user_id`, `type`, `target_movie_id`, `target_user_id`, `created_at`) VALUES
(1, 2, 'favorite', NULL, NULL, '2025-10-18 14:53:03'),
(2, 3, 'comment', NULL, NULL, '2025-10-18 14:53:03');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `alembic_version`
--

CREATE TABLE `alembic_version` (
  `version_num` varchar(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `alembic_version`
--

INSERT INTO `alembic_version` (`version_num`) VALUES
('506dc5a139ca');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `comments`
--

CREATE TABLE `comments` (
  `comment_id` int(11) NOT NULL,
  `movie_id` int(11) DEFAULT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `content` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `comments`
--

INSERT INTO `comments` (`comment_id`, `movie_id`, `parent_id`, `user_id`, `content`, `created_at`) VALUES
(3, 13, NULL, 2, 'Nagyon jó film volt, főleg a zenei aláfestés!', '2025-11-23 16:26:42'),
(5, 13, NULL, 13, 'Nagyon király volt a film, legkomolyabb!!!', '2025-12-08 19:27:59'),
(6, 13, NULL, 13, 'Nagyon király volt a film, legkomolyabb!!!', '2025-12-08 19:28:32');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `favorites`
--

CREATE TABLE `favorites` (
  `user_id` int(11) NOT NULL,
  `movie_id` int(11) NOT NULL,
  `added_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `favorites`
--

INSERT INTO `favorites` (`user_id`, `movie_id`, `added_at`) VALUES
(2, 13, '2025-10-21 11:30:59'),
(13, 14, '2025-12-08 18:33:50');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `friends`
--

CREATE TABLE `friends` (
  `requester_id` int(11) NOT NULL,
  `addressee_id` int(11) NOT NULL,
  `status` enum('pending','accepted','declined') NOT NULL,
  `requested_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `accepted_at` datetime DEFAULT NULL
) ;

--
-- A tábla adatainak kiíratása `friends`
--

INSERT INTO `friends` (`requester_id`, `addressee_id`, `status`, `requested_at`, `accepted_at`) VALUES
(1, 2, 'accepted', '2025-11-17 15:45:11', '2025-11-17 16:45:11'),
(2, 3, 'accepted', '2025-11-17 15:44:57', '2025-11-17 16:44:57');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `messages`
--

CREATE TABLE `messages` (
  `message_id` int(11) NOT NULL,
  `sender_id` int(11) DEFAULT NULL,
  `receiver_id` int(11) DEFAULT NULL,
  `content` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `read_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `messages`
--

INSERT INTO `messages` (`message_id`, `sender_id`, `receiver_id`, `content`, `created_at`, `read_at`) VALUES
(1, 2, 3, 'Hey, did you watch Inception?', '2025-10-18 14:53:03', NULL),
(2, 3, 2, 'Yes! It was amazing.', '2025-10-18 14:53:03', NULL),
(3, 1, 2, 'Szia, ez egy teszt üzenet!', '2025-10-23 18:08:32', '2025-10-23 20:08:32'),
(4, 1, 2, 'Szia, innen Postmanből!', '2025-10-23 18:15:11', '2025-10-23 20:15:11'),
(5, 1, 2, 'Helló innen Postmanből!', '2025-10-23 16:22:23', NULL),
(6, 1, 2, 'mizuka?!', '2025-10-23 16:23:02', NULL),
(7, 1, 2, 'mizuka?!', '2025-10-23 16:23:42', NULL),
(8, 1, 2, 'Hello a terminálból!', '2025-10-26 16:54:04', NULL),
(9, 1, 2, 'Szia cica!', '2025-10-26 16:54:32', NULL),
(10, 2, 1, 'Szia te állat!', '2025-10-26 16:55:20', NULL),
(11, 1, 2, 'hello szia szevasz van nálatok terasz?', '2025-11-04 09:31:10', NULL),
(12, 1, 2, 'Helló szia szevasz', '2025-12-08 18:25:05', NULL),
(13, 1, 2, 'Helló szia szevasz', '2025-12-08 18:25:34', NULL);

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `movies`
--

CREATE TABLE `movies` (
  `movie_id` int(11) NOT NULL,
  `title` varchar(150) NOT NULL,
  `release_year` smallint(6) DEFAULT NULL,
  `director` varchar(100) DEFAULT NULL,
  `genre` varchar(50) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `poster_url` varchar(255) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `movies`
--

INSERT INTO `movies` (`movie_id`, `title`, `release_year`, `director`, `genre`, `description`, `poster_url`, `created_by`, `created_at`) VALUES
(13, 'inception', 2010, 'Christopher Nolan', 'Sci-fi', 'Sci-fi thriller', 'inception.jpg', 1, '2025-11-15 13:11:54'),
(14, 'Interstellar', 2014, 'Christopher Nolan', 'Sci-fi,Adventure,Drama', 'Epic space adventure with a touch of mystery', 'Interstellar.webp', 1, '2025-11-15 13:12:18');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `refresh_token`
--

CREATE TABLE `refresh_token` (
  `refresh_ID` varchar(255) NOT NULL,
  `user_id` int(11) NOT NULL,
  `expires_at` datetime NOT NULL,
  `revoked` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `refresh_token`
--

INSERT INTO `refresh_token` (`refresh_ID`, `user_id`, `expires_at`, `revoked`) VALUES
('c99f9fa5e0102139759feac6da81553761b09e7792e4be4ca64bcc23d55f366f', 13, '2025-12-08 20:52:17', 0);

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `roles`
--

CREATE TABLE `roles` (
  `role_id` int(11) NOT NULL,
  `role_name` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `roles`
--

INSERT INTO `roles` (`role_id`, `role_name`) VALUES
(2, 'admin'),
(3, 'moderator'),
(1, 'user');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `avatar_url` varchar(255) DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `role_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `users`
--

INSERT INTO `users` (`user_id`, `username`, `email`, `password_hash`, `avatar_url`, `bio`, `role_id`, `created_at`, `deleted_at`) VALUES
(1, 'admin', 'admin@example.com', 'hashed_password', NULL, NULL, 2, '2025-10-18 14:53:03', NULL),
(2, 'user1', 'user1@example.com', 'hashed_password', 'bartos.jpg', NULL, 1, '2025-10-21 11:07:44', NULL),
(3, 'user2', 'user2@example.com', 'hashed_password', NULL, NULL, 1, '2025-10-18 14:53:03', NULL),
(4, '', 'teszt@example.com', '$2y$10$6lbN6DIYU41vXdQolle0B.6.bZ2H1OBGTdhblWzCpwT9UQs71f5J6', 'bartos.jpg', NULL, NULL, '2025-11-15 17:18:17', NULL),
(6, 'kispista', 'teszd@example.com', '$2y$10$9aJ2C/r2.VWwYZRdkfVB9upzyF2eF2K1eznkprwolH8sKFfqVVwSW', 'avatar_6_1763554172.jpg', NULL, 1, '2025-11-19 12:09:32', NULL),
(13, 'Beno', 'bencus2002@gmail.com', '$2y$10$bLrlmXDVRRAjvxtZT5kfjOgiBCnZhDJhjObBQCk86RlCEcK4eInye', 'base.jpg', NULL, 1, '2025-12-01 13:11:08', NULL);

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `account_validate`
--
ALTER TABLE `account_validate`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `activities`
--
ALTER TABLE `activities`
  ADD PRIMARY KEY (`activity_id`),
  ADD KEY `target_movie_id` (`target_movie_id`),
  ADD KEY `target_user_id` (`target_user_id`),
  ADD KEY `user_id` (`user_id`);

--
-- A tábla indexei `alembic_version`
--
ALTER TABLE `alembic_version`
  ADD PRIMARY KEY (`version_num`);

--
-- A tábla indexei `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`comment_id`),
  ADD KEY `movie_id` (`movie_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `fk_comments_parent` (`parent_id`);

--
-- A tábla indexei `favorites`
--
ALTER TABLE `favorites`
  ADD PRIMARY KEY (`user_id`,`movie_id`),
  ADD KEY `movie_id` (`movie_id`);

--
-- A tábla indexei `friends`
--
ALTER TABLE `friends`
  ADD PRIMARY KEY (`requester_id`,`addressee_id`),
  ADD KEY `addressee_id` (`addressee_id`);

--
-- A tábla indexei `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`message_id`),
  ADD KEY `receiver_id` (`receiver_id`),
  ADD KEY `sender_id` (`sender_id`);

--
-- A tábla indexei `movies`
--
ALTER TABLE `movies`
  ADD PRIMARY KEY (`movie_id`),
  ADD KEY `created_by` (`created_by`);

--
-- A tábla indexei `refresh_token`
--
ALTER TABLE `refresh_token`
  ADD PRIMARY KEY (`refresh_ID`);

--
-- A tábla indexei `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`role_id`),
  ADD UNIQUE KEY `role_name` (`role_name`);

--
-- A tábla indexei `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `username` (`username`),
  ADD KEY `role_id` (`role_id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `account_validate`
--
ALTER TABLE `account_validate`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT a táblához `activities`
--
ALTER TABLE `activities`
  MODIFY `activity_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT a táblához `comments`
--
ALTER TABLE `comments`
  MODIFY `comment_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT a táblához `messages`
--
ALTER TABLE `messages`
  MODIFY `message_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT a táblához `movies`
--
ALTER TABLE `movies`
  MODIFY `movie_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT a táblához `roles`
--
ALTER TABLE `roles`
  MODIFY `role_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT a táblához `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- Megkötések a kiírt táblákhoz
--

--
-- Megkötések a táblához `activities`
--
ALTER TABLE `activities`
  ADD CONSTRAINT `activities_ibfk_1` FOREIGN KEY (`target_movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `activities_ibfk_2` FOREIGN KEY (`target_user_id`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `activities_ibfk_3` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Megkötések a táblához `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_comments_parent` FOREIGN KEY (`parent_id`) REFERENCES `comments` (`comment_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Megkötések a táblához `favorites`
--
ALTER TABLE `favorites`
  ADD CONSTRAINT `favorites_ibfk_1` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`movie_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `favorites_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Megkötések a táblához `friends`
--
ALTER TABLE `friends`
  ADD CONSTRAINT `friends_ibfk_1` FOREIGN KEY (`addressee_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `friends_ibfk_2` FOREIGN KEY (`requester_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Megkötések a táblához `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `messages_ibfk_1` FOREIGN KEY (`receiver_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `messages_ibfk_2` FOREIGN KEY (`sender_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Megkötések a táblához `movies`
--
ALTER TABLE `movies`
  ADD CONSTRAINT `movies_ibfk_1` FOREIGN KEY (`created_by`) REFERENCES `users` (`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Megkötések a táblához `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
