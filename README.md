# AI Demo 1

这个仓库包含一个完整的 AI 前后端整合 Demo 项目，主要功能包括：

- **AI 聊天模块**：支持普通聊天和流式聊天接口。
- **RAG 文档问答模块**：基于文档实现检索与生成问答功能。
- **代码助手模块**：提供代码解释、修复、重构和测试功能的工具。
- **调试面板**：支持 API 调用的日志记录和调试日志的可视化查看。

## 核心技术栈

- **后端**：Node.js + Express
- **前端**：React + TypeScript

## 项目结构

```
server/
├── index.ts          # 后端入口文件
├── routes/           # 后端 API 路由 (chat, rag-qa, code-assistant)
├── utils/            # 工具函数
├── types/            # TypeScript 类型定义
```

```
src/
├── components/       # React 组件 (ChatPage, KnowledgeCenter, CodeAssistantPage, DebugPanel)
├── hooks/            # 自定义 Hook (useChat, useStreamingChat, useRagQA, useCodeAssistant, useDebugLogger)
├── types/            # TypeScript 类型定义 (Chat, RAG, DebugLog 等)
├── utils/            # 工具函数 (AIClient 封装, logHelper)
```

## 使用方式

1. 克隆代码仓库：
   ```
   git clone https://github.com/XiaoZhengTou/aiDemo1.git
   ```
2. 安装项目依赖：
   ```
   npm install
   ```
3. 启动开发服务器：
   ```
   npm run dev
   ```

## 功能清单

- [ ] 实现 AI 聊天模块（普通聊天 + 流式聊天）
- [ ] 构建 RAG 文档问答模块
- [ ] 添加代码助手模块
- [ ] 集成调试面板