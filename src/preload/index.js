const { contextBridge, ipcRenderer } = require('electron');

// 只向页面暴露设置读写能力（保持 contextIsolation）
// 自定义 UA
contextBridge.exposeInMainWorld('uaApi', {
  // cfg: { enabled, value }，enabled=false 时恢复默认
  setUa: (cfg) => ipcRenderer.invoke('ua:set', cfg),
  // 读取已保存的 UA 配置（含默认值）
  getUa: () => ipcRenderer.invoke('ua:get')
});

contextBridge.exposeInMainWorld('proxyApi', {
  // 设置代理；cfg: { mode, type, host, port, user, pass }
  // mode：direct 不使用代理 / system 跟随系统设置 / custom 使用下方指定的 HTTP 或 SOCKS5
  setProxy: (cfg) => ipcRenderer.invoke('proxy:set', cfg),
  // 读取已保存的代理配置（用于启动时回填表单）
  getProxy: () => ipcRenderer.invoke('proxy:get')
});
