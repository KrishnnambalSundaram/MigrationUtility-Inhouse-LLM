1. `WORCINV_INVOICE_CONNECTION_METERING_READING_SOURCERecord`: Represents a single record in the source table.
2. `RCINV_INVOICE_CONNECTION_METERING_READING_SOURCERecord`: A wrapper class around the above record, providing additional functionality.
3. `ENINV_INVOICE_CONNECTION_METERING_READING_SOURCEEntityRecord`: Another wrapper class around the original record data.
4. `WORLINV_INVOICE_CONNECTION_METERING_READING_SOURCERecordList` and `RLINV_INVOICE_CONNECTION_METERING_READING_SOURCERecordList`: Lists of records, which can be used to store and manipulate multiple records.

* `ToRecordList(WORCINV_INVOICE_CONNECTION_METERING_READING_SOURCERecord[] array)`: Returns an instance of `RLINV_INVOICE_CONNECTION_METERING_READING_SOURCERecordList` containing the provided array of records.
* `FromRecordList(RLINV_INVOICE_CONNECTION_METERING_READING_SOURCERecordList rl)`: Returns an array of `WORCINV_INVOICE_CONNECTION_METERING_READING_SOURCERecord` instances from the provided list of records.

Overall, this code provides a robust and flexible data structure framework for managing invoice connection metering reading sources.