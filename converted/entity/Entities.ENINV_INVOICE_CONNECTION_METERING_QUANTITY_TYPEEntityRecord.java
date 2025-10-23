**Structs and Classes**

	* `varWSCode`
	* `varWSDescription`
	* `varWSIsFeed`
	* `varWSOrder`

	* `ssENINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPE` (not shown in this snippet)

**Implicit Operators**

* `WORCINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecord` to/from `RCINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecord`
* `ENINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPEEntityRecord` to/from `WORCINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecord`

**Methods**

* `ToRecordList`: Converts an array of `WORCINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecord` records to a list of `RCINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecord` records.
* `FromRecordList`: Converts a list of `RCINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecord` records to an array of `WORCINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecord` records.

**Constructor**

* `WORLINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecordList(WORCINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecord[] r)`: Initializes a new instance of the `WORLINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecordList` struct with an array of `WORCINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecord` records.
* `RLINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecordList(RLINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecordList rl)`: Initializes a new instance of the `RLINV_INVOICE_CONNECTION_METERING_QUANTITY_TYPERecordList` struct by duplicating another instance.

Overall, this code appears to be part of an inventory management system that uses these structs and classes to represent data related to invoice connections, metering quantities, and inventory items.