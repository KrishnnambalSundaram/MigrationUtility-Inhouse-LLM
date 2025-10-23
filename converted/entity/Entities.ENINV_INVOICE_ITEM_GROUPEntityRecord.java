* `WORCINV_INVOICE_ITEM_GROUPRecord` to/from `RCINV_INVOICE_ITEM_GROUPRecord`
* `ENINV_INVOICE_ITEM_GROUPEntityRecord` to/from `WORCINV_INVOICE_ITEM_GROUPRecord`
* `WORLINV_INVOICE_ITEM_GROUPRecordList` to/from `RLINV_INVOICE_ITEM_GROUPRecordList` and vice versa
* `WORLINV_INVOICE_ITEM_GROUPRecordList` to/from `WORCINV_INVOICE_ITEM_GROUPRecord[]`

Some potential improvements:

* Consider using more descriptive property names instead of abbreviations like `varWSId` or `ssENINV_INVOICE_ITEM_GROUP`.
* Some of the conversions are not entirely clear without additional context (e.g., why use `WORLINV_INVOICE_ITEM_GROUPRecordList` instead of `RLINV_INVOICE_ITEM_GROUPRecordList`).
* Some methods, such as those in the `WORLINV_INVOICE_ITEM_GROUPRecordList` class, appear to be incomplete or not fully implemented.