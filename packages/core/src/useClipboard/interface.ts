/**
 * @title useClipboard
 * @returns_en Returns a readonly tuple containing the clipboard text, copy function, and support status.
 * @returns 返回包含剪贴板文本、复制函数和支持状态的只读元组.
 * @returns_zh-Hant 返回包含剪貼簿文字、複製函式和支援狀態的唯讀元組.
 */
export type UseClipboard = (
  /**
   * @en Optional configuration options.
   * @zh 可选配置参数.
   * @zh-Hant 可選配置參數.
   */
  options?: UseClipboardOptions
) => readonly [
  string,
  (txt: string) => Promise<void>,
  /**
   * @en Whether the browser supports the Clipboard API.
   * @zh 浏览器是否支持 Clipboard API.
   * @zh-Hant 瀏覽器是否支援 Clipboard API.
   */
  boolean,
]

/**
 * @title UseClipboardOptions
 */
export interface UseClipboardOptions {
  /**
   * @en Whether to read from the clipboard on mount and on copy/cut/focus events. Set to `false` for write-only usage without triggering clipboard read permissions.
   * @zh 是否在挂载时以及 copy/cut/focus 事件时读取剪贴板。设为 `false` 可仅用于写入而不触发剪贴板读取权限提示。
   * @zh-Hant 是否在掛載時以及 copy/cut/focus 事件時讀取剪貼簿。設為 `false` 可僅用於寫入而不觸發剪貼簿讀取權限提示。
   * @defaultValue true
   */
  read?: boolean
}
