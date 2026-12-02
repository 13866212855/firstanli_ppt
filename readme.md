# 《用数据说话》教学创新案例申报与课件工作台

本项目是为教育部课程教材研究所、北京师范大学出版社联合主办的“新课程背景下教学创新案例征集（第一批）”活动打造的专用教学设计与全套申报材料生成工作台（对应信息科技八年级上册第4单元 4.3《监测绿植土壤湿度——物联网数据呈现（用数据说话）》）。

## 核心功能

1. **16:9 课件全真预览与全屏授课**：支持切换“完整申报版（16页）”与“纯课堂授课版（12页）”，内置可交互的小张同学 16 次提交双轴曲线、CSV 清洗对比表与全班 56%《数据分析生命周期》靶向柱状图。
2. **课件内容精修与备注编辑**：支持在线精修每页标题、正文卡片、教师提问话语与演讲者备注，自动保存在浏览器本地。
3. **双轴仿真互动实验室**：提供“时间升序重排 → 文本转数值 → 勾选次坐标轴”三步交互实操仿真，直观演示破除得分与用时量纲差的完整过程。
4. **评审对标与全套上报材料直出**：在“评审对标”页签下对照一等奖 100 分评审指标逐项映射证据，并支持浏览器端直接导出四项标准文档：
   - 《刘家阳+基本信息表.docx》（独立文件）
   - 《单元整体规划（模板1 · 优化版）.docx》（含内嵌高清单元结构图）
   - 《课时教学设计（模板2 · 优化版）.docx》（含内嵌图1—图5及AI伦理规范）
   - 《教学课件（模板3 · 完整申报版）.pptx》（含原生可编辑双轴图表与演讲者备注）

## 大模型统一接入配置

项目已在服务器端路由 `/api/llm`（与 `lib/llm.ts`）中配置统一大模型接口回退参数（默认端点 `https://apihub.agnes-ai.com/v1`），并支持通过环境变量 `LLM_BASE_URL`、`LLM_API_KEY`、`LLM_MODEL` 进行覆盖（见 `.env.example`）。

## 本地开发运行

```bash
npm install --legacy-peer-deps
npm run dev
```

打开浏览器访问 `http://localhost:3000`。

## Docker 容器化与一键部署说明

本项目已配置生产级多阶段 `Dockerfile`（同步备份为 `Dockerbak.txt`）、`.dockerignore` 与 Windows 一键部署脚本：

- **构建方案**：采用多阶段构建（基于 `next.config.ts` 的 `output: 'standalone'` 精简运行时），构建阶段按 `package-lock.json` 通过 `npm ci --legacy-peer-deps` 精确安装依赖，显著提升网络抗中断能力。
- **镜像与容器名**：`firstanli_ppt`
- **宿主机映射端口**：`7904`（容器内部端口 `3000`）
- **本地数据持久化目录**：`D:\docker\firstanli_ppt\data`（挂载至容器 `/app/data`）

### 1. 本地 Windows + Docker Desktop 部署

双击或运行根目录脚本：

```bat
redeploy.bat
```

部署成功后访问：`http://localhost:7904`

### 2. 一键打包并部署到远程 Linux 服务器

双击或运行根目录脚本：

```bat
upload2remote.bat
```

脚本将自动在本地构建镜像、导出 tar 包上传至 `172.29.173.42:/bak/tar`，并在远程启动容器（挂载 `/bak/docker/firstanli_ppt/data:/app/data`，加入 `mynet` 网络），完成后可访问 `http://172.29.173.42:7904`。

### 3. 更新依赖或重建锁文件注意事项

若后续修改了 `package.json` 或删除过锁文件，**必须先在项目根目录执行以下命令重新生成 `package-lock.json`**（必须携带 `--legacy-peer-deps`），然后再运行 `redeploy.bat` 或 `upload2remote.bat`：

```bash
npm install --legacy-peer-deps --package-lock-only
```

若本机开启系统代理并遇到国内镜像源 SSL 中断，可临时绕过代理直连：

```bash
npm install --legacy-peer-deps --package-lock-only --noproxy "*" --fetch-retries=5
```
