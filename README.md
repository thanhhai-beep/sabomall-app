# Get Started

Requirements: Node 18.x

```bash
$ export FONTAWESOME_NPM_AUTH_TOKEN=CA0B8D1A-6060-442C-BFD8-02FD266EAD3A
$ npm i
```

# Development

```bash
$ npm run dev
```

# Folder structure

| **Folder**    | **Description**                       |
| ------------- | ------------------------------------- |
| **api**       | Define functions to call API          |
| **app**       | App router and section component      |
| **component** | Shared components                     |
| **config**    | Config                                |
| **hook**      | Define custom hooks                   |
| **provider**  | Config Provider: Ant, ReactQuery...   |
| **type**      | Define type for application by domain |
| **util**      | Helpers                               |

# Repository secrets:

- VERCEL_ORG_ID: Chính là Vercel ID (vào vercel >> account >> settings >> tìm vercel id)
- VERCEL_PROJECT_ID: vào vercel >> project >> settings >> General >> project id
- VERCEL_TOKEN: theo hướng dẫn [sau](https://vercel.com/guides/how-do-i-use-a-vercel-api-access-token)

# Cách lấy lệnh xoá vercel env nhanh

Lưu ý: **Production không dùng cách này**

Chạy lệnh sau để pull env về file `.env.local` dựa theo tham số `environment` và `git-branch`

```
vercel env pull --environment=preview --git-branch=astronaut
```

Sau đó chạy file `vercel-remove-env.ps1` bằng powershell để lấy lệnh xoá env. Có 2 tham số theo thứ tự lần lượt là:

- Path đến file env
- Tên branch ứng với môi trường preview

```
.\vercel-remove-env.ps1 .\.env.local astronaut
```

Lấy được lệnh rồi thì chọn các lệnh cần chạy rồi paste và powershell là được (Có nhiều env được vercel tạo thêm)

# Localhost Environment

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_ROOT=https://api-dev.dota.gobizdev.com
NEXT_PUBLIC_API_CB_PAY=https://chen.dota.gobizdev.com
NEXT_PUBLIC_AUTH_PROVIDER=http://heracles.gobizdev.com
NEXT_PUBLIC_M1_API_URL=https://bachhac.order.gobizdev.com
NEXT_PUBLIC_M2_API_URL=https://bachhac.admin.gobizdev.com
NEXT_PUBLIC_WEB_URL=https://dev.sabomall.com
NEXT_PUBLIC_X_TENANT=m26
NEXT_PUBLIC_GSA_BI=https://gsa.bi.gobizdev.com
NEXT_PUBLIC_GA_CODE=G-0KE21Y7TBJ
NEXT_EXCHANGE_RATE=3340
```

# Development Environment

- Git branch: `dev`
- Environment information

```bash
NEXT_PUBLIC_APP_URL=https://dev.m.sabomall.com
NEXT_PUBLIC_API_ROOT=https://api-dev.dota.gobizdev.com
NEXT_PUBLIC_API_CB_PAY=https://chen.dota.gobizdev.com
NEXT_PUBLIC_AUTH_PROVIDER=http://heracles.gobizdev.com
NEXT_PUBLIC_M1_API_URL=https://bachhac.order.gobizdev.com
NEXT_PUBLIC_M2_API_URL=https://bachhac.admin.gobizdev.com
NEXT_PUBLIC_WEB_URL=https://dev.sabomall.com
NEXT_PUBLIC_X_TENANT=m26
NEXT_PUBLIC_GSA_BI=https://gsa.bi.gobizdev.com
NEXT_PUBLIC_GA_CODE=G-0KE21Y7TBJ
NEXT_EXCHANGE_RATE=3340
FONTAWESOME_NPM_AUTH_TOKEN=CA0B8D1A-6060-442C-BFD8-02FD266EAD3A
```

# Staging Environment

- Git branch: `staging`
- Environment information

```bash
NEXT_PUBLIC_APP_URL=https://staging.m.sabomall.com
NEXT_PUBLIC_API_ROOT=https://api-dev.dota-pilot.gobizdev.com
NEXT_PUBLIC_API_CB_PAY=https://chen.dota-pilot.gobizdev.com
NEXT_PUBLIC_AUTH_PROVIDER=http://heracles.gobizdev.com
NEXT_PUBLIC_M1_API_URL=https://dada.order.gobizdev.com
NEXT_PUBLIC_M2_API_URL=https://dada.admin.gobizdev.com
NEXT_PUBLIC_WEB_URL=https://staging.sabomall.com
NEXT_PUBLIC_X_TENANT=tete
NEXT_PUBLIC_GSA_BI=https://gsa.bi.gobizdev.com
NEXT_PUBLIC_GA_CODE=G-0KE21Y7TBJ
NEXT_EXCHANGE_RATE=3340
FONTAWESOME_NPM_AUTH_TOKEN=CA0B8D1A-6060-442C-BFD8-02FD266EAD3A
```
