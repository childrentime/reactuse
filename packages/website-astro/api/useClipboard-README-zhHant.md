### useClipboard

#### Returns
`readonly [string, (txt: string) => Promise<void>, boolean]`: 返回包含剪貼簿文字、複製函式和支援狀態的唯讀元組.

#### Arguments
|參數名|描述|類型|預設值|
|---|---|---|---|
|options|可選配置參數.|[UseClipboardOptions](#useclipboardoptions) \| undefined |-|

### UseClipboardOptions

|參數名|描述|類型|預設值|
|---|---|---|---|
|read|是否在掛載時以及 copy/cut/focus 事件時讀取剪貼簿。設為 `false` 可僅用於寫入而不觸發剪貼簿讀取權限提示。|boolean |`true`|