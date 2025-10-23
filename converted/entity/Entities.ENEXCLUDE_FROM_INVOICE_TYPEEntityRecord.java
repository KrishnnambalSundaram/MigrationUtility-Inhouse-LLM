1. `WORCEXCLUDE_FROM_INVOICE_TYPERecord`: Represents a record in an exclude-from-invoice type.
2. `ENEXCLUDE_FROM_INVOICE_TYPEEntityRecord`: Represents a record in an exclude-from-invoice type entity.
3. `RLEXCLUDE_FROM_INVOICE_TYPERecordList`: Represents a list of records in an exclude-from-invoice type.
4. `WORLEXCLUDE_FROM_INVOICE_TYPERecordList`: Represents a list of records in an exclude-from-invoice type with additional metadata.

* `varWSCode`, `varWSDescription`, and `varWSOrder` (public string, public string, and public int respectively)
* `ssCode`, `ssDescription`, and `ssOrder` (public string, public string, and public int respectively in the `ENEXCLUDE_FROM_INVOICE_TYPEEntityRecord` class)

* `WORCEXCLUDE_FROM_INVOICE_TYPERecord` to `RCEXCLUDE_FROM_INVOICE_TYPERecord`
* `RLEXCLUDE_FROM_INVOICE_TYPERecordList` to `WORCLEXCLUDE_FROM_INVOICE_TYPERecordList`
* `WORCEXINCLUDE_FROM_INVOICE_TYPERecord[]` to `RLEXCLUDE_FROM_INVOICE_TYPERecord[]`

* `ToRecordList`: Converts an array of `WORCEXCLUDE_FROM_INVOICE_TYPERecord` objects to a list of `RLEXCLUDE_FROM_INVOICE_TYPERecord`
* `FromRecordList`: Converts a list of `RLEXCLUDE_FROM_INVOICE_TYPERecord` objects to an array of `WORCEXINCLUDE_FROM_INVOICE_TYPERecord`

Based on this information, I would recommend:

* Reviewing the documentation and comments in the code to understand its purpose and functionality.
* Considering refactoring or reorganizing the code to improve maintainability and readability.