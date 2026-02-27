# 动力引擎 (Power Engine)

一个帮助你突破心理障碍、唤醒行动力的激励应用。通过AI生成的犀利话语，直击痛点，骂醒你的懒惰！

![Preview](https://via.placeholder.com/800x450/1a1a1a/ff2d2d?text=Power+Engine)

## ✨ 特性

- 🎯 **直击痛点** - AI生成的激励话语，犀利、现实、一针见血
- 🔥 **视觉冲击** - 暗黑高级风格，配合炫酷动画效果
- ⏱️ **2分钟觉醒** - 每轮展示2分钟，自动停止
- 🛡️ **API安全** - 使用环境变量保护你的API Key

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/JasonBuildAI/DoubleEncourage.git
cd DoubleEncourage
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制 `.env.example` 为 `.env` 并填入你的 DeepSeek API Key：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```
DEEPSEEK_API_KEY=你的API密钥
```

> 💡 如何获取 DeepSeek API Key？
> 1. 访问 [DeepSeek API](https://platform.deepseek.com/)
> 2. 注册账号并获取 API Key

### 4. 启动服务

```bash
npm start
```

打开浏览器访问：http://localhost:3000

## 📖 使用方法

1. 在输入框中写下你不想做的事情
2. 点击「开始觉醒」按钮
3. AI会生成10-15条犀利激励话语
4. 每条话会以炫酷动画展示约5秒
5. 2分钟后自动停止，或手动点击「停止」

## 🛠️ 技术栈

- **前端**: HTML5, CSS3, JavaScript (原生)
- **后端**: Node.js, Express
- **AI**: DeepSeek API (deepseek-chat模型)

## 📁 项目结构

```
DoubleEncourage/
├── public/
│   └── index.html      # 前端页面
├── server.js           # 后端服务
├── package.json        # 项目配置
├── .env.example       # 环境变量示例
├── .gitignore         # Git忽略配置
└── README.md          # 说明文档
```

## ⚙️ 可配置项

### 修改端口

在 `.env` 文件中添加：

```
PORT=3000
```

### 修改激励风格

编辑 `server.js` 中的 system prompt 来定制AI的语气和行为。

## 🔒 安全提示

- **不要** 将 `.env` 文件提交到 Git
- **不要** 在前端代码中硬编码 API Key
- 定期轮换你的 API Key

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📝 License

MIT License

---

Made with ❤️ by JasonBuildAI
