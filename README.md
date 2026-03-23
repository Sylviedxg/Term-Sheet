# Term Sheet - 融资48小时生存实验

> 一款沉浸式创业融资模拟游戏，体验从0到Term Sheet的48小时生死时速。

![Term Sheet](https://img.shields.io/badge/React-18.x-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite) ![License](https://img.shields.io/badge/License-MIT-green)

## 游戏简介

你刚刚辞掉了稳定的工作，产品上线3个月，DAU 800，增长停滞。你的天使投资人最后一笔钱下个月耗尽。你有48小时参加一场Demo Day，在那之前，你需要让至少一个投资人对你感兴趣。

每一个选择都会影响你的命运。你能拿到Term Sheet吗？

## 特性

- **沉浸式叙事体验** - Bloomberg Terminal风格的视觉设计，冷峻金融感
- **资源管理系统** - 跑道、信任度、故事力、心态四维资源博弈
- **分支剧情** - 8个核心节点，多种选择路径
- **7种结局** - 从Term Sheet到创始人崩溃，每个结局都是一个故事
- **动态效果** - 解密文字、故障文字、模糊渐入等多种动画效果
- **投资人记忆** - 你的选择会被记住，某些flag会在后期触发隐藏后果

## 资源系统

| 资源 | 图标 | 初始值 | 说明 |
|------|------|--------|------|
| 跑道 | 💰 | 8周 | 时间货币，每个节点自动流失 |
| 信任度 | 🤝 | 30/100 | 投资人综合印象，可涨可跌 |
| 故事力 | 🧠 | 60/100 | BP质量+数据准备度 |
| 心态 | 😮‍💨 | 80/100 | 归零触发burnout结局 |

## 结局一览

- 🏆 **Term Sheet到手** - 击败99%
- 📋 **进入DD** - 击败85%
- 🤝 **战略投资人** - 击败70%
- 💀 **跑道断裂** - 击败35%
- 🎭 **被FA忽悠** - 击败20%
- 🧠 **创始人崩溃** - 击败15%
- 🚪 **主动放弃** - 击败0%

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/Sylviedxg/Term-Sheet.git
cd Term-Sheet

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 技术栈

- **React 18** - 用户界面
- **Vite 5** - 构建工具
- **IBM Plex Mono** - 等宽字体
- **DM Serif Display** - 标题字体

## 项目结构

```
src/
├── components/
│   ├── backgrounds/     # 背景动效组件
│   │   ├── LetterGlitch.jsx
│   │   └── FaultyTerminal.jsx
│   ├── text/            # 文字动效组件
│   │   ├── DecryptedText.jsx
│   │   ├── GlitchText.jsx
│   │   ├── BlurText.jsx
│   │   ├── SplitText.jsx
│   │   └── CountUp.jsx
│   ├── IntroPage.jsx    # 开场页
│   ├── GamePage.jsx     # 游戏主页
│   └── EndingPage.jsx   # 结局页
├── data/
│   ├── story.js         # 故事节点数据
│   └── endings.js       # 结局数据
├── styles/
│   └── index.css        # 全局样式
└── App.jsx              # 主应用
```

## 视觉设计

- **色系**: 深黑背景 (#080808) + 金色点缀 (#C8A96E) + 红色警示 (#C0392B)
- **字体**: IBM Plex Mono (正文) + DM Serif Display (标题)
- **动效**: 扫描线、字符雨、故障效果、解密动画

## License

MIT License

---

*"你不是真的想要那笔钱，你只是害怕失去那个梦想。这是两件不同的事。"*
