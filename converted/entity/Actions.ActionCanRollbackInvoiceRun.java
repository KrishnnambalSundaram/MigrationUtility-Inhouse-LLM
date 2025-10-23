Here are some observations and potential improvements:

To improve the code, consider the following suggestions:

1. **Extract methods**: Break down the complex logic into smaller, more manageable methods.
2. **Use constants and enums**: Define constants or enums for magic numbers and values to make the code more readable and maintainable.
3. **Use parameterized queries**: Consider using a template engine or parameterized queries to improve performance and security.
4. **Improve timing mechanism**: Use a more robust timing mechanism, such as `Stopwatch` or `DateTime.Now.Subtract(Start DateTime)`, to measure query execution time accurately.
5. **Simplify error handling**: Simplify the exception handling by using a more generic `DataBaseException` class instead of catching specific exceptions.

csharp
public RLINV_INVOICE_RUNINV_INVOICE_ITEM_GROUPINV_INVOICE_PROCESSINV_INVOICERecordList GetInvoicesByInvoiceRunId(int maxRecords, int qploINV_INVOICE_RUN_Id)
{
    string sql = "SELECT * FROM {0} WHERE {1}";
    BitArray[] opt = new BitArray[4];
    // ...

    RLINV_INVOICE_RUNINV_INVOICE_ITEM_GROUPINV_INVOICE_PROCESSINV_INVOICERecordList outParamList;
    try
    {
        outParamList = ExecuteQuery(sql, qploINV_INVOICE_RUN_Id);
    }
    catch (DataBaseException ex)
    {
        throw new DataBaseException("Error executing query.", ex);
    }
    finally
    {
        // ...
    }

    return outParamList;
}

private RLINV_INVOICE_RUNINV_INVOICE_ITEM_GROUPINV_INVOICE_PROCESSINV_INVOICERecordList ExecuteQuery(string sql, object paramValue)
{
    // Implement parameterized query logic here
    // ...

    RLINV_INVOICE_RUNINV_INVOICE_ITEM_GROUPINV_INVOICE_PROCESSINV_INVOICERecordList outParamList;
    try
    {
        outParamList = new RLINV_INVOICE_RUNINV_INVOICE_ITEM_GROUPINV_INVOICE_PROCESSINV_INVOICERecordList();
        // ...
    }
    catch (Exception ex)
    {
        throw new DataBaseException("Error executing query.", ex);
    }
    finally
    {
        // ...
    }

    return outParamList;
}
Note that this is just an example, and you may need to modify the code to fit your specific requirements.