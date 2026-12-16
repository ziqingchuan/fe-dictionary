/**
 * 写文本进剪贴板。
 * 宿主 WebView 常不开放异步 Clipboard API，所以失败后退回 execCommand。
 * 全站复制都走这里，不要在组件里直接调 navigator.clipboard。
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  }
}
