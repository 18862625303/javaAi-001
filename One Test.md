

### 整体思路（先说人话版）

- **你现在已经：项目能跑、数据库 OK、Apipost 准备好。**
- 接下来只要：**用 Apipost 连续调用一次 `/api/admin/save-config`，分别写入导航 / Banner / 页脚 3 个组件配置**，前端页面就会从骨架屏变成完整页面。
- 我下面给你：
  - **一套完整的“测试项目”配置 JSON（可直接复制到 Apipost）**
  - **对应的数据库查看语句**
  - **回滚测试数据的 SQL 脚本**

---

### 一、在 Apipost 里配置接口（一次搞定）

- **接口信息**

  - **URL**: `http://localhost:3001/api/admin/save-config`
  - **Method**: `POST`
  - **Headers**:
    - `Content-Type`: `application/json`
    - `Authorization`: `Bearer 你在 backend/.env 里的 ADMIN_TOKEN_SECRET`

- **Apipost 操作步骤**

  1. 新建一个 `Collection`（比如叫「组件配置测试」）
  2. 在里边新建第一个请求：`配置导航栏`
     - Method 选 `POST`
     - URL 填：`http://localhost:3001/api/admin/save-config`
     - Headers 按上面填好
     - Body 选 `raw` + `JSON`
  3. 把下面我给你的 JSON 贴进去，点「发送」
  4. 同样方式，再建两个请求：`配置Banner`、`配置Footer`，只换请求体 JSON 即可

---

### 二、测试项目：`projectId = "demo_project_01"` 的完整配置示例

> 说明：和 README 里的例子类似，但风格完全不一样，方便你区分“官方 demo”和你自己的“测试项目”。

#### 1. 导航栏 `CommonNavbar` 的测试数据

Body（JSON）：

```json
{
  "projectId": "demo_project_01",
  "componentType": "CommonNavbar",
  "configData": {
    "logo": {
      "url": "https://vitejs.dev/logo.svg",
      "alt": "My Demo Site",
      "height": "36px"
    },
    "navLinks": [
      { "text": "主页", "url": "/" },
      { "text": "功能", "url": "/features" },
      { "text": "联系我们", "url": "/contact" }
    ],
    "backgroundColor": "#0f172a",
    "isSticky": true
  }
}
```

#### 2. 顶部 Banner `CommonBanner` 的测试数据

```json
{
  "projectId": "demo_project_01",
  "componentType": "CommonBanner",
  "configData": {
    "title": {
      "text": "这是你的第一个可配置化站点",
      "color": "#f9fafb",
      "fontSize": "3rem"
    },
    "subtitle": {
      "text": "通过配置 + 组件，一次开发，多处复用",
      "color": "#e5e7eb",
      "fontSize": "1.25rem"
    },
    "backgroundImage": "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1800",
    "height": "70vh",
    "buttons": [
      { "text": "立即体验", "url": "#try", "color": "#22c55e" },
      { "text": "查看文档", "url": "#docs", "color": "#1d4ed8" }
    ]
  }
}
```

#### 3. 页脚 `CommonFooter` 的测试数据

```json
{
  "projectId": "demo_project_01",
  "componentType": "CommonFooter",
  "configData": {
    "backgroundColor": "#020617",
    "textColor": "#9ca3af",
    "linkColor": "#38bdf8",
    "copyrightText": "© 2026 Demo Project. All rights reserved.",
    "sections": [
      {
        "title": "产品",
        "links": [
          { "text": "演示站点", "url": "#" },
          { "text": "更新日志", "url": "#" }
        ]
      },
      {
        "title": "资源",
        "links": [
          { "text": "开发文档", "url": "#" },
          { "text": "常见问题", "url": "#" }
        ]
      }
    ],
    "qrCodes": [
      {
        "imageUrl": "https://avatars.githubusercontent.com/u/6128107?s=200&v=4",
        "caption": "扫码关注 Demo"
      }
    ]
  }
}
```

- **发送顺序**：实际无强制顺序，建议按「Navbar → Banner → Footer」发 3 次请求。
- **验证效果**：
  - 每次请求返回成功后，刷新 `http://localhost:5173`（或你实际前端端口）。
  - `projectId` 如果在前端是写死的 `default_project`，你可以暂时：
    - 要么把前端里的 `projectId` 改成 `demo_project_01`
    - 要么把上面 JSON 里的 `"projectId": "demo_project_01"` 改成 `"default_project"`

---

### 三、数据库层面：查看测试数据

在 MySQL 里执行（确认你用的是 `website_components` 数据库）：

```sql
USE website_components;

-- 查看你这次测试项目的数据
SELECT
  id,
  project_id,
  component_type,
  created_at,
  updated_at
FROM component_configs
WHERE project_id = 'demo_project_01';
```

如果你是用 `default_project` 做测试，把上面 `demo_project_01` 换掉即可。

---

### 四、回滚脚本（清理测试数据）

#### 1. 只删除本次测试项目的配置

```sql
USE website_components;

-- 删除指定 projectId 下的所有组件配置
DELETE FROM component_configs
WHERE project_id = 'demo_project_01';
```

如果你测试的时候用的是 `default_project`，就改成：

```sql
DELETE FROM component_configs
WHERE project_id = 'default_project';
```

#### 2. 完整重置整张表（危险，但最干净）

```sql
USE website_components;

-- 清空组件配置表（不可恢复，慎用）
TRUNCATE TABLE component_configs;
```

---

### 五、如果你想“从零到一”完整走一遍流程

1. 确认 `.env`（后端）和 `frontend/src/utils/crypto.ts` 里的 `AES_KEY` / `AES_IV` 一致，服务跑起来。
2. 用 Apipost 按上面 3 个 JSON，调用 `/api/admin/save-config` 写入数据。
3. 在浏览器里打开前端页面，看组件是否按配置展示。
4. 如果想重新设计一套风格：
   - 直接再调用 `/api/admin/save-config`（同一个 `projectId` + `componentType` 会触发更新）
   - 或先用 SQL `DELETE FROM component_configs WHERE project_id = 'xxx';` 回滚后，再重新配置。

如果你愿意，我也可以帮你专门设计一套「完全不一样的第二个项目」（比如 `projectId = "school_project_01"`，适合做学校官网风格），方便你对比多项目、多皮肤的效果。