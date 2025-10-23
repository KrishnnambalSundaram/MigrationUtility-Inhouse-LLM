**RCINV_INVOICE_EXPORT_QUEUE**

	+ `ssENINV_INVOICE_EXPORT_QUEUE`: a string that stores the ID of the invoice export queue.
	+ `varWSCorrectionStatusId`, `varWSCustomerTypeId`, `varWSDebitorNumber`, etc.: various fields that store data from the corresponding tables.

**WORCINV_INVOICE_EXPORT_QUEUERECORD**

* It provides implicit conversion operators to and from `RCINV_INVOICE_EXPORT_QUEUERECORD`.

**ENINV_INVOICE_EXPORT_QUEUEENTITYRECORD**

	+ `ssId`: a long that stores the ID of the invoice export queue.
	+ `ssCorrectionStatusId`, `ssCustomerTypeId`, etc.: various fields that store data from the corresponding tables.

**WORLINV_INVOICE_EXPORT_QUEUERECORDLIST**

**RLINV_INVOICE_EXPORT_QUEUELIST**

* It provides implicit conversion operators to and from `WORLINV_INVOICE_EXPORT_QUEUERECORDLIST`.

Some potential observations:

* There are no clear methods for manipulating or querying the data, beyond the implicit conversion operators.