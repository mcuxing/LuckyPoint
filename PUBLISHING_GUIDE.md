# Lucky Point 应用发布与测试指南

本文档旨在为 Lucky Point 应用提供移动端打包、测试及发布到 App Store 和 Google Play Store 的详细指引。由于本项目是基于 React 开发的 Web 应用，推荐使用 **Capacitor** 将其转换为原生移动应用。

## 1. 准备工作：将 Web 应用转换为移动应用

### 1.1 安装 Capacitor
在项目根目录下运行以下命令：
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npx cap init
```
按照提示输入 App 名称 (Lucky Point) 和包名 (例如 com.yourname.luckypoint)。

### 1.2 构建 Web 资源
```bash
npm run build
```

### 1.3 添加原生平台
```bash
npx cap add android
npx cap add ios
```

### 1.4 同步资源
每次修改 Web 代码并 build 后，都需要同步到原生项目：
```bash
npx cap sync
```

---

## 2. 真机测试指南

### 2.1 iPhone 15 Pro Max 测试
1. **环境要求**：Mac 电脑，安装最新版 Xcode。
2. **连接设备**：使用 USB-C 数据线将 iPhone 连接到 Mac。
3. **打开项目**：
   ```bash
   npx cap open ios
   ```
   这将自动打开 Xcode。
4. **配置签名**：
   - 在 Xcode 左侧导航栏点击项目根节点（App）。
   - 选择 "Signing & Capabilities"。
   - 在 "Team" 下拉框中添加你的 Apple ID（免费账号即可用于真机调试，有效期7天）。
5. **运行**：
   - 在 Xcode 顶部设备选择器中，选择你的 "iPhone 15 Pro Max"。
   - 点击 "Run" (播放按钮)。
   - 首次运行需要在 iPhone 上信任开发者证书：设置 -> 通用 -> VPN与设备管理 -> 信任你的账号。

### 2.2 Pixel 8 Pro (Android) 测试
1. **环境要求**：安装 Android Studio。
2. **开启开发者模式**：
   - 在 Pixel 8 Pro 上，进入 设置 -> 关于手机。
   - 连续点击 "版本号" 7次，直到提示已进入开发者模式。
   - 进入 设置 -> 系统 -> 开发者选项，开启 "USB 调试"。
3. **连接设备**：使用 USB 数据线将 Pixel 连接到电脑。
4. **打开项目**：
   ```bash
   npx cap open android
   ```
   这将自动打开 Android Studio。
5. **运行**：
   - Android Studio 会自动检测连接的 Pixel 8 Pro。
   - 点击顶部工具栏的 "Run" (绿色播放图标)。

---

## 3. 发布到 Apple App Store (iOS)

### 3.1 准备工作
- 注册 **Apple Developer Program** 账号（需年费 $99）。
- 准备好 App 图标（1024x1024）、启动图及各尺寸截图。

### 3.2 创建 App ID 和配置
1. 登录 [Apple Developer Center](https://developer.apple.com/account)。
2. 在 "Certificates, Identifiers & Profiles" 中创建 App ID (Bundle ID 需与 Xcode 中一致)。

### 3.3 App Store Connect 设置
1. 登录 [App Store Connect](https://appstoreconnect.apple.com)。
2. 点击 "+" -> "新建 App"。
3. 填写名称、语言、Bundle ID 等信息。
4. 在 "App 信息" 和 "定价与销售范围" 中完善资料。

### 3.4 打包与上传
1. 在 Xcode 中，选择设备为 "Any iOS Device (arm64)"。
2. 菜单栏选择 `Product` -> `Archive`。
3. 构建完成后，Xcode 会弹出 Organizer 窗口。
4. 点击 "Distribute App" -> "App Store Connect" -> "Upload"。
5. 按照指引完成签名和上传。

### 3.5 提交审核
1. 回到 App Store Connect 网页。
2. 在 "TestFlight" 标签页可以看到上传的构建版本（可能需要处理合规性信息）。
3. 在 "App Store" 标签页，选择构建版本。
4. 填写版本信息、上传截图、填写分级信息。
5. 点击右上角 "提交以供审核"。

---

## 4. 发布到 Google Play Store (Android)

### 4.1 准备工作
- 注册 **Google Play Console** 开发者账号（一次性费用 $25）。
- 生成签名密钥 (Keystore)。

### 4.2 生成签名包 (AAB)
1. 在 Android Studio 中，菜单栏选择 `Build` -> `Generate Signed Bundle / APK`。
2. 选择 "Android App Bundle" -> Next。
3. 创建新的 Key store (妥善保管密码和文件)。
4. 选择 Release 版本 -> Finish。
5. 生成的 `.aab` 文件位于 `android/app/release/` 目录。

### 4.3 Google Play Console 设置
1. 登录 [Google Play Console](https://play.google.com/console)。
2. 点击 "创建应用"。
3. 填写应用名称、语言、应用类型（应用/游戏）。
4. 完成 "设置您的应用" 仪表板中的所有任务（隐私政策、内容分级、目标受众等）。

### 4.4 上传与发布
1. 在左侧菜单选择 "正式版" (Production) 或 "内部测试" (Internal testing)。
2. 点击 "创建新版本" (Create new release)。
3. 上传之前生成的 `.aab` 文件。
4. 填写版本名称和发布说明。
5. 保存并点击 "检查发布" (Review release)。
6. 确认无误后，点击 "开始发布" (Start rollout)。

---

## 5. 注意事项
- **隐私政策**：App Store 和 Google Play 都强制要求提供隐私政策 URL。
- **图标与素材**：确保图标清晰，截图能反映 App 核心功能。
- **审核时间**：App Store 审核通常需要 1-3 天，Google Play 可能稍长。
