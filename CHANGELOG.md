# Changelog

All notable changes to this project will be documented in this file.

格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，
版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

## [1.2.12] - 2026-06-05

### Changed
- 修正描述：明确 SDK 仅支持浏览器端，移除 Node.js / Egg / 中台相关描述
- 更新 `package.json` description、README.md、README.en.md

## [1.2.11] - 2026-06-04

### Added
- 新增 CHANGELOG.md，规范版本变更记录

## [1.2.10] - 2026-06-03

### Changed
- CJS 构建目标降级为 ES5，提升老旧浏览器兼容性

## [1.2.9] - 2026-05-28

### Fixed
- `getHref()` / `getReferrer()` 增加 URL 解码，修复中文参数乱码问题

## [1.2.8] - 2026-05-23

### Changed
- `element_id` 字段类型放宽为 `string | number`

## [1.2.7] - 2026-05-19

### Added
- 新增 React 使用示例（类组件、函数组件、Context 三种方式）

### Changed
- 放开全部枚举参数类型限制（`share_content_type`、`search_type`、`source`、`action`、`platform_type`、`exit_type`），改为 `string` 以支持业务扩展

## [1.2.6] - 2026-05-16

### Changed
- 优化 README 排版，shields.io 徽章格式修正

## [1.2.5] - 2026-05-15

### Added
- README 新增「电商标准埋点方案」章节，包含事件枚举、追踪方法和枚举定义参考

## [1.2.3] - 2026-05-15

### Changed
- `page_name`、`element_type`、`share_target`、`stock_status` 等字段类型由枚举改为 `string`，保留枚举定义作为标准参考
- `engines.node` 最低版本要求由 `>=14.0.0` 放宽至 `>=8.0.0`

## [1.2.2] - 2026-05-14

### Fixed
- 修正 `package.json` 中 `files` 字段，确保 `vendor` 和 `README.en.md` 正确包含在发布包中

### Changed
- 重组 README 文档结构，新增英文版 README

## [1.2.1] - 2026-05-14

### Added
- 内置玄通 vendor SDK（`easdata.yifan.min.js`），无需额外引入

### Changed
- `AnalyticsConfig` 中除 `appKey` 外的字段改为可选

## [1.2.0] - 2026-05-13

### Added
- 主入口统一导出 `AnalyticsHelper` 和所有类型，支持单行 `import` 获取全部能力
- 新增 `vendor/easdata.yifan.min.js` 子路径导出

### Changed
- 抽取 `registerSdkClass` 至独立的 `registry.ts`，解决 `index.ts` ↔ `helper.ts` 循环依赖

## [1.1.0] - 2026-05-13

### Changed
- 合并所有类型定义到 `types.ts`，统一导出入口
- README 和源码注释切换为英文

## [1.0.0] - 2026-05-13

### Added
- 初始版本：玄通数据埋点 SDK TypeScript 封装
- 支持浏览器与 Node.js（Egg 项目）双端使用
- 双模块输出：CJS + ESM，附带 TypeScript 类型声明
- 子路径导出：`analytics-by-xuantong/helper`、`/types`

[1.2.12]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.11...v1.2.12
[1.2.11]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.10...v1.2.11
[1.2.10]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.9...v1.2.10
[1.2.9]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.8...v1.2.9
[1.2.8]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.7...v1.2.8
[1.2.7]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.6...v1.2.7
[1.2.6]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.5...v1.2.6
[1.2.5]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.3...v1.2.5
[1.2.3]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.2...v1.2.3
[1.2.2]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.1...v1.2.2
[1.2.1]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.2.0...v1.2.1
[1.2.0]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.1.0...v1.2.0
[1.1.0]: https://amiba.fun/kevin/node-analytics-xuantong/-/compare/v1.0.0...v1.1.0
[1.0.0]: https://amiba.fun/kevin/node-analytics-xuantong/-/tags/v1.0.0
