csharp
using System;
using System.Data;
using System.Data.SqlClient;
using System.Linq;

public class DownloadZipFile
{
    public static RLINV_INVOICE_DOCUMENTRecordList datasetqGetInvInvoiceDocumentsByInvoiceId(HeContext heContext, int maxRecords, IterationMultiplicity multiplicity)
    {
        // Query Iterations: Single {-unbound-}
        // Uses binary data: False

        var useMainTransaction = (multiplicity != IterationMultiplicity.Single || (maxRecords > 0 && maxRecords <= 150));

        using (var trans = useMainTransaction ? DatabaseAccess.ForCurrentDatabase.GetRequestTransaction() : DatabaseAccess.ForCurrentDatabase.GetReadOnlyTransaction())
        {
            var sqlCmd = trans.CreateCommand();

            string optimizedFields = "";
            if (!string.IsNullOrEmpty(heContext.EntityReferences))
            {
                optimizedFields = ", " + heContext.EntityReferences;
            }

            string sql = "SELECT ";
            if (maxRecords > 0)
            {
                sql += "TOP (" + maxRecords.ToString() + ") ";
            }
            sql += "NULL o0, NULL o1, NULL o2, [ENINV_INVOICE_DOCUMENT].[FILENAME] o3, [ENINV_INVOICE_DOCUMENT].[PATH] o4, NULL o5, NULL o6, NULL o7, NULL o8, NULL o9";

            if (useMainTransaction)
            {
                sql = "/* INV_InvoiceManagement_UI.DownloadZipFile.qGetInvInvoiceDocumentsByInvoiceId */" + sql;
            }

            sqlCmd.CommandText = sql;

            var outParamList = new RLINV_INVOICE_DOCUMENTRecordList();

            using (var dr = trans.ExecuteReader())
            {
                while (dr.Read())
                {
                    if (outParamList != null)
                    {
                        outParamList.Add(dr);
                    }
                }
            }

            return outParamList;
        }
    }
}