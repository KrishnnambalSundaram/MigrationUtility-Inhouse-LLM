To write similar code based on this snippet, you would need to:

* Use partial class syntax if needed to split the implementation of a class across multiple files or modules.

csharp
public struct MyRecord {
    public int Id { get; set; }
    public string Name { get; set; }
}

public class DataRecordConverter {
    public static List<MyRecord> ToMyRecords(List<OtherRecord> otherRecords) {
        var myRecords = new List<MyRecord>();
        foreach (var otherRecord in otherRecords) {
            myRecords.Add(new MyRecord {
                Id = otherRecord.Id,
                Name = otherRecord.Name
            });
        }
        return myRecords;
    }

    public static List<OtherRecord> FromMyRecords(List<MyRecord> myRecords) {
        var otherRecords = new List<OtherRecord>();
        foreach (var myRecord in myRecords) {
            otherRecords.Add(new OtherRecord {
                Id = myRecord.Id,
                Name = myRecord.Name
            });
        }
        return otherRecords;
    }
}