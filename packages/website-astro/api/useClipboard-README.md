### useClipboard

#### Returns
`readonly [string, (txt: string) => Promise<void>, boolean]`: Returns a readonly tuple containing the clipboard text, copy function, and support status.

#### Arguments
|Argument|Description|Type|DefaultValue|
|---|---|---|---|
|options|Optional configuration options.|[UseClipboardOptions](#useclipboardoptions) \| undefined |-|

### UseClipboardOptions

|Property|Description|Type|DefaultValue|
|---|---|---|---|
|read|Whether to read from the clipboard on mount and on copy/cut/focus events. Set to `false` for write-only usage without triggering clipboard read permissions.|boolean |`true`|