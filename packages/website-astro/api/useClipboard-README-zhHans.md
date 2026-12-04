### useClipboard

#### Returns
`readonly [string, (txt: string) => Promise<void>, boolean]`: 返回包含剪贴板文本、复制函数和支持状态的只读元组.

#### Arguments
|参数名|描述|类型|默认值|
|---|---|---|---|
|options|可选配置参数.|[UseClipboardOptions](#useclipboardoptions) \| undefined |-|

### UseClipboardOptions

|参数名|描述|类型|默认值|
|---|---|---|---|
|read|是否在挂载时以及 copy/cut/focus 事件时读取剪贴板。设为 `false` 可仅用于写入而不触发剪贴板读取权限提示。|boolean |`true`|