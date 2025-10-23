1. `ENINV_INVOICE_CONNECTION_CREDITED_INSTALMENTEntityRecord`:
	* Represents an entity record in the invoice connection credited installment.
2. `WORCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord`:
	* Represents a record in the invoice connection credited installment.
	* Has constructors to initialize from the `ENINV_INVOICE_CONNECTION_CREDITED_INSTALMENTEntityRecord` struct.
3. `RCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord`:
	* Represents a record in the invoice connection credited installment.
	* Has constructors to initialize from the `WORCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord` struct and a simple constructor for empty records.
4. `RLINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecordList`:
	* Represents a list of records in the invoice connection credited installment.
	* Has constructors to initialize from various sources, including a simple constructor for empty lists and a constructor that takes a list of `WORCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord` instances.
5. `WORLINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecordList`:
	* Represents a list of records in the invoice connection credited installment.
	* Has constructors to initialize from various sources, including a simple constructor for empty lists and a constructor that takes an array of `RCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord` instances.

* `ENINV_INVOICE_CONNECTION_CREDITED_INSTALMENTEntityRecord` is the base class for all other records.
* `WORCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord` and `RCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord` are derived from `ENINV_INVOICE_CONNECTION_CREDITED_INSTALMENTEntityRecord`, with the former being a more general-purpose record and the latter representing a specific instance of an entity record.
* `RLINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecordList` represents a list of records, with each record being an instance of either `WORCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord` or `RCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord`.
* `WORLINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecordList` represents a list of records, with each record being an instance of `WORCINV_INVOICE_CONNECTION_CREDITED_INSTALMENTRecord`.