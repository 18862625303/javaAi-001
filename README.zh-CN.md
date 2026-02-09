# 全栈可配置化组件系统 - 详细中文说明

本项目是一个前后端一体化的通用组件解决方案。前端使用 Vue.js 构建，后端使用 Node.js 构建。其核心思想是：将网站的公共部分（如导航栏、横幅、页脚）的样式和数据，通过后端接口进行统一配置和管理。前端在加载时，根据项目ID动态获取这些配置，并渲染出对应的组件，从而实现“一次开发，多处复用，轻松换肤”的目标。

## 核心特性

- **组件化与配置化分离**: 彻底解耦，组件只负责展示，配置决定其内容与外观。
- **动态渲染**: 前端根据 `projectId` 获取配置，一套组件代码可适配无限个项目。
- **数据安全**:
    - **传输加密**: 前后端通过接口传输的配置数据是经过 AES-256-CBC 加密后的密文。
    - **存储加密**: 数据库中存储的也是加密后的配置，防止数据库泄露导致信息被窃取。
    - **接口鉴权**: 所有API接口都受Token保护，防止未经授权的非法调用。
- **性能优化**:
    - **配置缓存**: 前端会将解密前的配置密文缓存在 `localStorage` 中，30分钟内避免重复请求。
    - **资源懒加载**: 图片、音频等大资源使用 `IntersectionObserver` 实现，仅当其进入视口时才加载。
    - **骨架屏**: 在配置加载完成前，显示平滑的骨架屏动画，提升用户体验。
- **开发体验**:
    - **一体化管理**: 项目采用 Monorepo（单体仓库）结构，一条命令即可同时安装、启动前后端服务。
    - **开箱即用**: 提供完整的数据库脚本、环境配置示例和启动说明，只需简单配置即可运行。

## 技术栈详解

#### 前端 (Frontend)
- **Vue 3.4+**: 使用最新的组合式API（Composition API）和 `<script setup>` 语法糖，代码更简洁、逻辑更清晰。
- **Vite 5+**: 基于原生ESM的构建工具，提供闪电般的冷启动和热更新速度。
- **TypeScript 5+**: 为项目提供强大的类型约束，提升代码健壮性和可维护性。
- **axios**: 成熟可靠的HTTP客户端，用于与后端API进行通信。
- **crypto-js**: 用于在前端解密从后端获取的配置数据。

#### 后端 (Backend)
- **Node.js 22+ & Express 4+**: 轻量、高效的后端框架，非常适合构建RESTful API。
- **MySQL 8+**: 稳定、主流的关系型数据库，用于持久化存储组件配置。
- **mysql2**: 高性能的MySQL驱动，支持Promise API，完美适配 `async/await`。
- **dotenv**: 用于管理环境变量，将敏感信息（如数据库密码、密钥）与代码分离。
- **Helmet & CORS**: 提供基础的Web安全防护（如设置安全HTTP头）和跨域资源共享支持。

---

## 快速上手指南

请遵循以下步骤，在您的本地环境中完整地运行此项目。

### 1. 环境准备

- **Node.js**: 请确保您的Node.js版本为 v20 或更高。
- **MySQL**: 请确保您的MySQL版本为 v8 或更高。
- **Git**: 用于克隆项目代码。
- **API工具 (推荐)**: [Postman](https://www.postman.com/) 或 [Insomnia](https://insomnia.rest/)，用于后续向后端发送配置数据。

### 2. 克隆与安装

```bash
# 1. 克隆项目到本地
git clone <your-repository-url>

# 2. 进入项目根目录
cd <repository-name>

# 3. 一键安装所有依赖 (包括根目录、前端、后端)
npm run install:all
cd frontend
npm install
cd ../
cd backend
npm install
```
`npm run install:all` 命令会首先安装根目录的 `concurrently` 依赖，然后自动进入 `frontend` 和 `backend` 目录分别执行 `npm install`。

### 3. 环境配置 (关键步骤)

您需要为前端和后端分别创建并配置 `.env` 文件。

#### **后端配置**
1. 进入 `backend` 目录: `cd backend`
2. 复制示例文件: `cp .env.example .env`
3. 编辑 `.env` 文件，填入您的真实信息。

```bash
cd backend
cp .env.example .env
```

```dotenv
# .env 文件内容

# 服务端口
BACKEND_PORT=3001

# 数据库连接信息
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password  # <--- 替换成您的MySQL密码
DB_NAME=website_components       # <--- 建议保持不变，与db.sql脚本对应
DB_PORT=3306

# --- 安全密钥配置 (请务必修改为自己的随机字符串) ---

# AES-256 加密密钥 (必须是32个字符)
# 在线生成工具: https://www.random.org/strings/?num=1&len=32&digits=on&upperalpha=on&loweralpha=on&unique=on&format=html&rnd=new
AES_KEY=your_super_secret_32_byte_aes_key # <--- 替换

# AES-CBC 初始向量 (必须是16个字符)
# 在线生成工具: https://www.random.org/strings/?num=1&len=16&digits=on&upperalpha=on&loweralpha=on&unique=on&format=html&rnd=new
AES_IV=your_secret_16_byte_aes_iv # <--- 替换

# --- API Token (用于接口身份验证) ---

# 普通用户API Token (用于前端读取配置)
API_TOKEN_SECRET=your_api_token_secret_string # <--- 替换

# 管理员API Token (用于后端保存/更新配置)
ADMIN_TOKEN_SECRET=your_admin_token_secret_string # <--- 替换

这两个是后端API认证所需的令牌，应为：
  1. 随机长字符串，难以猜测。
  2. 互不相同，以区分普通用户和管理员权限。
  3. 严格保密，切勿公开。
您可以选择以下方法：
* 在线工具:
  * 访问如 随机字符串生成器 (https://www.random.org/strings/)
    这类网站。您可以设置字符集（大小写字母、数字、特殊字符）和长度来生成。
  * 或者 GUID生成器 (https://www.guidgen.com/)，
    但GUID固定32位且字符集有   限，随机性稍弱。
* 命令行:
  * Node.js: 在您的终端中输入 node -e
    "console.log(require('crypto').randomBytes(32).toString('hex'))"。
    这会生成一个64个字符长的十六进制字符串，非常适合。
  * Python: 在终端中输入 python -c "import os;
    print(os.urandom(32).hex())"，同样会生成一个随机的十六进制字符串。
示例（请勿直接使用，仅作参考！）
  * API_TOKEN_SECRET=a8b3c9d7e6f50123456789abcdef0123456789abcdef0123456789abcdef
  * ADMIN_TOKEN_SECRET=z9y8x7w6v5u4t3s2r1q0p9o8n7m6l5k4j3i2h1g0f9e8d7c6b5a43210
请务必为这两个变量生成您自己的、独一无二的随机字符串，并将其填入 backend/.env 文件中。


```
**注意**: `AES_KEY` 和 `AES_IV` 的值需要同时配置到前端的 `frontend/src/utils/crypto.ts` 文件中，以保证加解密算法一致,
`API_TOKEN_SECRET` 的值需要同时配置到前端的 `frontend/src/services/api.ts`文件中，以保证加解密算法一致。
#### **前端配置**
`frontend/.env` 文件已默认创建，通常无需修改。
```dotenv
# VITE_API_BASE_URL 指向后端API地址
VITE_API_BASE_URL=http://localhost:3001/api
```

### 4. 数据库初始化
1. 确保您的MySQL服务正在运行。
2. 使用您的MySQL客户端（如命令行、Navicat、DBeaver等）执行 `backend/db.sql` 脚本。
   此脚本会自动创建名为 `website_components` 的数据库和 `component_configs` 表。

   ```bash
   # 示例: 使用MySQL命令行客户端
   mysql -u root -p < backend/db.sql
   ```

### 5. 启动项目
回到 **项目根目录**，执行 `dev` 命令。

```bash
npm run dev
```
此命令会同时启动后端服务 (默认 `3001` 端口) 和前端开发服务器 (默认 `5173` 端口)。

浏览器访问 `http://localhost:5174/`，您将看到一个由骨架屏组成的页面。这是因为数据库中还没有任何配置数据。

---

## 如何配置组件数据 (必做)

您需要使用API工具（如Postman）向后端发送数据，来“填充”您的网站。

- **接口地址**: `http://localhost:3001/api/admin/save-config`
- **请求方法**: `POST`
- **请求头 (Headers)**:
  - `Content-Type`: `application/json`
  - `Authorization`: `Bearer <your_admin_token_secret_string>` (请将 `<...>` 替换为您在后端`.env`中设置的 `ADMIN_TOKEN_SECRET` 的值)
- **请求体 (Body)**: 选择 `raw` 和 `JSON` 格式。

以下是为 `projectId` 为 `default_project` 的项目配置三个核心组件的完整JSON示例。**您需要为每个组件都发送一次POST请求。**

#### **1. 配置 CommonNavbar**
```json
{
  "projectId": "default_project",
  "componentType": "CommonNavbar",
  "configData": {
    "logo": {
      "url": "https://vuejs.org/images/logo.png",
      "alt": "Vue Logo",
      "height": "40px"
    },
    "navLinks": [
      { "text": "首页", "url": "/" },
      { "text": "关于我们", "url": "/about" },
      { "text": "文档", "url": "https://vuejs.org", "target": "_blank" }
    ],
    "backgroundColor": "#ffffff",
    "isSticky": true
  }
}
```

#### **2. 配置 CommonBanner**
```json
{
  "projectId": "default_project",
  "componentType": "CommonBanner",
  "configData": {
    "title": {
      "text": "欢迎来到可配置化的世界",
      "color": "#ffffff",
      "fontSize": "3.5rem"
    },
    "subtitle": {
      "text": "一个由 Vue3 + Node.js 驱动的全栈组件系统",
      "color": "#e0e0e0",
      "fontSize": "1.5rem"
    },
    "backgroundImage": "https://images.unsplash.com/photo-1554189097-94974124a924?q=80&w=2070",
    "height": "80vh",
    "buttons": [
      { "text": "开始探索", "url": "#", "color": "#42b883" },
      { "text": "查看源码", "url": "#", "color": "#34495e" }
    ]
  }
}
```
#### **3. 配置 CommonFooter**
```json
{
  "projectId": "default_project",
  "componentType": "CommonFooter",
  "configData": {
    "backgroundColor": "#2c3e50",
    "textColor": "#bdc3c7",
    "linkColor": "#3498db",
    "copyrightText": "© 2026 Gemini, Inc. 保留所有权利。",
    "sections": [
      {
        "title": "产品",
        "links": [
          { "text": "功能介绍", "url": "#" },
          { "text": "价格方案", "url": "#" }
        ]
      },
      {
        "title": "支持",
        "links": [
          { "text": "帮助中心", "url": "#" },
          { "text": "联系我们", "url": "#" }
        ]
      }
    ],
    "qrCodes": [
        { "imageUrl": "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png", "caption": "官方公众号" }
    ]
  }
}
```
每成功发送一次请求后，刷新您的前端页面 `http://localhost:5173`，对应的组件就会从骨架屏状态变成您刚刚配置的样子。

---

## 如何扩展新组件

本项目的核心优势在于扩展性。假如您需要新增一个 `CommonContent`（通用内容区块）组件，只需遵循以下步骤：

1.  **定义类型**: 在 `frontend/src/types/config.ts` 中，为新组件添加 `ContentConfig` 接口。
    ```typescript
    export interface ContentConfig {
      title: string;
      text: string;
      imageUrl?: string;
      layout: 'image-left' | 'image-right';
    }
    // 并将其加入 ComponentConfig 联合类型
    export type ComponentConfig = NavbarConfig | BannerConfig | FooterConfig | ContentConfig;
    ```
2.  **创建组件文件**: 在 `frontend/src/components/` 目录下创建 `CommonContent.vue`。
3.  **实现组件逻辑**: 在组件内部，调用 `useConfig` 来获取数据。
    ```vue
    <script setup lang="ts">
    import { useConfig } from '@/composables/useConfig';
    import type { ContentConfig } from '@/types/config';

    const props = defineProps<{ projectId: string }>();
    const { config, isLoading, isError } = useConfig<ContentConfig>(props.projectId, 'CommonContent');
    </script>
    <template>
      <!-- 在这里根据 config, isLoading, isError 渲染你的组件 -->
    </template>
    ```
4.  **在页面中使用**: 在 `App.vue` 或其他视图中引入并使用它。
    ```vue
    <template>
      ...
      <CommonContent :project-id="projectId" />
      ...
    </template>
    ```
5.  **添加新配置**: 使用Postman，发送一个新的POST请求，其中 `componentType` 设置为 `"CommonContent"`，并提供符合 `ContentConfig` 接口的 `configData`。
**后端完全无需任何改动！**

---

## 安全性说明

- **密钥管理**: 项目的安全性与您的环境变量直接相关。**任何时候都不要将 `.env` 文件提交到Git仓库。** 请使用项目根目录的 `.gitignore` 文件来确保它们被忽略。
- **前端密钥**: 前端的加解密密钥 (`crypto.ts`中) 是通过简单的拆分混淆来增加获取难度的，但这并非绝对安全。对于需要客户端解密数据的场景，这是一种常见的权衡。如果您的数据敏感度极高，请考虑使用服务器端渲染（SSR）或完全不同的架构，避免在客户端暴露任何解密逻辑。
- **Token机制**: 当前使用静态Token进行认证。对于需要区分用户、权限更复杂的应用，建议升级为JWT（JSON Web Tokens）认证体系，实现用户登录、Token刷新和过期等功能。
