* `varWSDescription`: The description for the invoice document.
	* `varWSFileNamePrefix`: The file name prefix for the invoice document.
	* `varWSFileExtension`: The file extension for the invoice document.
	* `varWSMimeType`: The MIME type for the invoice document.
	* `varWSOrder`: The order of the invoice document.

	* `ssENINV_INVOICE_DOCUMENT_TYPE`: A reference to the corresponding `WORCINV_INVOICE_DOCUMENT_TYPERecord` instance.

The struct has two implicit conversion operators: one that converts from `WORCINV_INVOICE_DOCUMENT_TYPERecord` and another that converts from `RCINV_INVOICE_DOCUMENT_TYPERecord`.

	* `ssDescription`: The description for the invoice document.
	* `ssFileNamePrefix`: The file name prefix for the invoice document.
	* `ssFileExtension`: The file extension for the invoice document.
	* `ssMimeType`: The MIME type for the invoice document.
	* `ssOrder`: The order of the invoice document.

The struct has two implicit conversion operators: one that converts from `WORCINV_INVOICE_DOCUMENT_TYPERecord` and another that converts from `ENINV_INVOICE_DOCUMENT_TYPEEntityRecord`.

	* `Append`: Adds a new instance to the end of the list.
	* `Advance`: Moves the current position in the list to the next position.

	* `Array`: Returns the underlying array of invoice document type records.

The class has three implicit conversion operators: one that converts from `RLINV_INVOICE_DOCUMENT_TYPERecordList`, another that converts from `WORCINV_INVOICE_DOCUMENT_TYPERecord[]`, and a constructor that takes an array of invoice document type records as input.