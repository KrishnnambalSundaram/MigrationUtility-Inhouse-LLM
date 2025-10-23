* `varWSId` (ID)
	* `varWSOrderId` (order ID)
	* `varWSItemId` (item ID)
	* `varWSContractGridConnectionId` (contract grid connection ID)
	* `varWSQuantity` (quantity)
	* `varWSReference` and `varWSReference2` (reference fields)
	* `varWSIdentificationCode` (identification code)
	* `varWSCreatedOn` and `varWSModifiedOn` (creation and modification dates)
	* `varWSOnOverallBill` (on overall bill flag)
	* `varWSDeliveryAddressId` (delivery address ID)
	* `varWSIsActive` (is active flag)
	* `varWSInvoiceType` (invoice type)
	* `varWSCreatedByUser` and `varWSModifiedByUser` (created and modified by users)

	* `ssId` (ID)
	* `ssOrderId` (order ID)
	* `ssItemId` (item ID)
	* `ssContractGridConnectionId` (contract grid connection ID)
	* `ssQuantity` (quantity)
	* `ssReference`, `ssReference2`, `ssIdentificationCode`, `ssCreatedOn`, and `ssModifiedOn` (reference fields, creation and modification dates, identification code)

* `FromRecordList` and `ToRecordList`: Methods for converting between lists of order item records.
* `Append`, `Advances`, and `Eof`: Methods for navigating through a list of order item records.

Overall, this code appears to be part of an invoice management system that involves tracking orders, invoices, and inventory items.