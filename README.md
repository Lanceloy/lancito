# Lancito — 私人 3D 旅途地理志 (v2.0 云端中转协作版)

## 方案二：Cloudflare Pages 安全中转环境变量清单
在 Cloudflare Pages 项目 → `Settings` → `Variables and Secrets` 中配置以下 6 项（敏感项勾选 Encrypt）：
- `GITHUB_OWNER`：你的 GitHub 用户名（例如 `Lanceloy`）
- `GITHUB_REPO`：仓库名（例如 `lancito`）
- `GITHUB_BRANCH`：分支名（填 `main`）
- `GITHUB_TOKEN`：GitHub Fine-grained PAT（需勾选 `Contents: Read and write` 与 `Pull requests: Read and write`）
- `ADMIN_PASSCODE`：站长专属发布口令（输入后直接推送 `main` 上线）
- `GUEST_PASSCODES`：好友投稿邀请码（支持 `昵称:口令` 格式，逗号分隔，例如 `Zeqing:2026,Friend:8888`，提交后自动创建 PR 待审核）
- `GEMINI_API_KEY`（可选）：填入后站长与好友均可使用云端杂志级双语翻译与精修，Key 绝不暴露到前端。
