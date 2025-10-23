1.  **RCINV_INVOICE_CONNECTIONRecord**: Represents a single invoice connection record.
2.  **ENINV_INVOICE_CONNECTIONEntityRecord**: Represents a single entity within an invoice connection (e.g., a customer, supplier, etc.).
3.  **WORCINV_INVOICE_CONNECTIONRecord** and **WORLINV_INVOICE_CONNECTIONRecordList**: These represent the data types for invoice connections in their entirety.
4.  **RLINV_INVOICE_CONNECTIONRecordList**, **WORLINV_INVOICE_CONNECTIONRecordList**, and their respective operators: These are used to manage collections of invoice connection records.

csharp
// Creating an instance of RCINV_INVOICE_CONNECTIONRecord
RCINV_INVOICE_CONNECTIONRecord record = new RCINV_INVOICE_CONNECTIONRecord();

record.ssENINV_INVOICE_CONNECTION = // some connection data

// Converting between individual record data types and list data types
WORLINV_INVOICE_CONNECTIONRecord[] array = ToRecordList(new WORCINV_INVOICE_CONNECTIONRecord[5] { /* some records */ });
RLINV_INVOICE_CONNECTIONRecordList rl = FromRecordList(array);

These classes and methods form a robust foundation for managing invoice connection data in the system.