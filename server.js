/* 源码 / Docker 部署入口：启动逻辑都在 src/boot.js，这里只负责调用 */
import { startServer } from './src/boot.js';

startServer().catch((e) => {
  console.error('[server] 启动失败', e);
  process.exit(1);
});