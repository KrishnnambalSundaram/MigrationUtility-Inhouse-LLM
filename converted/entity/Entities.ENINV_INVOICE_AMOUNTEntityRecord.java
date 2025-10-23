**Overview**

* `WORCINV_INVOICE_AMOUNTRecord`: represents an invoice amount record
* `RCINV_INVOICE_AMOUNTRecord`: represents a reference to an invoice amount record
* `ENINV_INVOICE_AMOUNTEntityRecord`: represents an entity record for an invoice amount
* `RLINV_INVOICE_AMOUNTRecordList`: represents a list of invoice amount records
* `WORLINV_INVOICE_AMOUNTRecordList`: represents a list of invoice amount records with additional information

* `WORCINV_INVOICE_AMOUNTRecord` and `RCINV_INVOICE_AMOUNTRecord` have an implicit cast operator that allows converting from one to the other.
* `ENINV_INVOICE_AMOUNTEntityRecord` and `WORCINV_INVOICE_AMOUNTRecord` also have an implicit cast operator.
* `RLINV_INVOICE_AMOUNTRecordList` and `WORLINV_INVOICE_AMOUNTRecordList` have an explicit cast operator that allows converting between them.

**Methods**

* `ToRecordList`: a static method in the `WORCINV_INVOICE_AMOUNTRecord` class that creates a list of invoice amount records from an array of `WORCINV_INVOICE_AMOUNTRecord` objects.
* `FromRecordList`: a static method in the `WORCINV_INVICEAMOUNTRecord` class that creates an array of `WORCINV_INVOICE_AMOUNTRecord` objects from a list of `RLINV_INVOICE_AMOUNTRecord` objects.

**Usage**

**Notes**

* The code uses several utility classes, such as `BaseAppUtils` and `BuiltInFunction`.