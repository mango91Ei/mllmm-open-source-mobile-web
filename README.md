# 元局 · 解盘移动端（H5）

紫微排盘与解盘结果的移动端页面，Vue 3 + Vite + Vant 4。排盘、卦象、历史记录都在前端交互，解盘文本走配套后端接口。

配套项目：

- 解盘后端：[mllmm-open-source-backend-psa](https://github.com/mango91Ei/mllmm-open-source-backend-psa)
- 解盘模型（GGUF + Modelfile）：[mllmm-open-source-s22-model](https://github.com/mango91Ei/mllmm-open-source-s22-model)
- 训练工程：[mllmm-open-source-psa-train](https://github.com/mango91Ei/mllmm-open-source-psa-train)

在线演示：[元局奇门](http://39.105.88.194/qm/) - [元局紫微](http://39.105.88.194/psa/) - [网页版](http://39.105.88.194/web/)。演示站只放了界面和排盘交互，没有解盘模型；本地把后端起起来就能看到完整解盘。

## 启动

```bash
npm install
npm run dev      # 开发，默认 3101 端口
npm run build    # 打包到 dist/
npm run preview  # 预览打包结果
```

开发环境请求 `http://localhost:19001/api`，见 `.env.development`；`vite.config.js` 里也配了 `/api` → `http://localhost:19001` 的代理，和后端默认端口一致。后端换了端口的话，两处要一起改。生产环境 `.env.production` 用相对路径 `/api`，构建时 `base` 为 `/psa/`，由网关按子路径转发。

## 与后端的约定

`src/utils/aes.js` 的 `DEFAULT_KEY` 必须和后端 `application.yml` 的 `crypto.aes.key` 相同，`src/api/request.js` 里的 `SYS_CODE` 是系统码密文，换密钥后要重新加密。仓库里这几处都是演示值，正式环境记得换掉。

## 功能

- 生辰、性别录入与排盘确认，排盘按钮金色渐变、宫位高亮
- 命盘、卦象详情、历史记录
- 请求 AES 加密，自动携带系统码
- 移动端视口适配、截图预览、城市选择、加载动画

技术栈：Vue 3.4、Vite 5.2、Vant 4.9、Pinia 2.1、axios 1.6，视口适配用 postcss-px-to-viewport-8-plugin。

## 目录

```
src/
├── api/          # 请求封装、AES 通信、系统码注入
├── components/   # 通用组件与排盘、罗盘、卦象等业务组件
├── constants/    # 城市、64 卦、五行、地支等常量
├── router/       # 路由
├── stores/       # Pinia 状态
├── utils/        # 加解密、格式化、历史、主题等
└── main.js       # 入口
```

## 许可

Apache License 2.0，详见 [LICENSE](LICENSE)。项目仅供传统文化研究与学习，不构成任何命理决策、投资、医疗或人生建议。
