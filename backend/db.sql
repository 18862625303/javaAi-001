-- SQL 脚本：用于创建 component_configs 表
-- 此脚本专为 MySQL 8+ 版本设计

-- 如果不存在，则创建数据库 `website_components`，并设置字符集为 utf8mb4 和排序规则为 utf8mb4_unicode_ci
CREATE DATABASE IF NOT EXISTS `website_components` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 切换到 `website_components` 数据库
USE `website_components`;

-- 如果不存在，则创建 `component_configs` 表
CREATE TABLE IF NOT EXISTS `component_configs` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '唯一标识符，自增主键',
  `project_id` VARCHAR(255) NOT NULL COMMENT '项目唯一标识符，用于区分不同的网站项目',
  `component_type` VARCHAR(255) NOT NULL COMMENT '组件类型（例如：CommonBanner, CommonNavbar, CommonFooter等）',
  `encrypted_config` TEXT NOT NULL COMMENT '组件的 AES-256-CBC 加密后的 JSON 配置数据',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '记录创建时间',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '记录最后更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_project_component` (`project_id`, `component_type`) COMMENT '确保每个项目下，每种组件类型只有一条唯一的配置'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='存储网站组件的加密配置信息';

-- 数据插入示例（仅用于测试目的，实际数据插入将通过管理员 API 完成）
-- 注意：'encrypted_config' 字段应为实际的加密字符串。
/*
INSERT INTO `component_configs` (project_id, component_type, encrypted_config)
VALUES
('default_project', 'CommonNavbar', 'U2FsdGVkX1... (此处放置加密数据)'),
('default_project', 'CommonBanner', 'U2FsdGVkX1... (此处放置加密数据)'),
('default_project', 'CommonFooter', 'U2FsdGVkX1... (此处放置加密数据)');
*/