For example, in the `RCst_LocationConnectionRecord` class:
csharp
[JsonProperty("st_LocationConnection")]
public ssINV_InvoiceManagement_UI.RestRecords.JSONSTst_LocationConnectionStructure Attrst.LocationConnection;

For example:
csharp
public static Func<ssINV_InvoiceManagement_UI.RestRecords.JSONRCst_LocationConnectionRecord, RCst_LocationConnectionRecord> FromStructureDelegate(IBehaviorsConfiguration config)
{
    return (RCst_LocationConnectionRecord s) => FromStructure(s, config);
}

private static RCst_LocationConnectionRecord FromStructure(RCst_LocationConnectionRecord s, IBehaviorsConfiguration config)
{
    RCst_LocationConnectionRecord result = new RCst_LocationConnectionRecord(null);
    if (s != null)
    {
        result.ssSTst_LocationConnection = ssINV_InvoiceManagement_UI.RestRecords.JSONSTst_LocationConnectionStructure.ToStructure(s.Attrst.LocationConnection, config);
    }
    return result;
}

Overall, this code provides a set of classes and methods for working with various types of records in an invoice management system, using JSON serialization and deserialization to convert between these data models and their JSON representations.