using System;
using System.Collections.Generic;
using System.Text;
using System.Text.RegularExpressions;
using System.Configuration;
using System.Drawing;
using System.Data;
using System.Data.SqlClient;
using System.Data.SqlTypes;
using Microsoft.SqlServer.Server;
using Aspose.Cells;

namespace Infrastructure
{



    public class TabQuery
    {
        public TabQuery()
        { }
        public string Query;
        public string Tabname;
        public string ConnectionString;
        public int CommandTimeout;
        public string TargetConnectionString;
        public string TargetTable;
        public string OutFilePath;
        public string UserName;
        public string Password;
        public string GroupID;
        public string FromDayID;
        public string ToDayID;
        public string STMT_ID = "NULL";
    }

    public class TabDataTable
    {
        public TabDataTable()
        { }
        public DataTable dtContent;
        public string Tabname;
    }




    public class ExcelUtilitiesBase
    {
        protected static string DBConnStr = "";
    }

    public class ExcelUtilities : ExcelUtilitiesBase
    {



        public ExcelUtilities()
        {

        }

        public ExcelUtilities(string strConnectionString)
        {
            DBConnStr = strConnectionString;
        }



        public string createMultiTabExcelFromQuery(
            string completeFileName,
            string strDBServer,
            string strDBName,
            string strDBUser,
            string strDBPass,
            string strSupportFilePath,
            List<string> sqlQuerys,
            string putTotalsOnTop,
            ref List<TabQuery> TeraDataQueries,
            ref List<TabQuery> OracleQueries,
            ref List<TabQuery> SqlQueries,
            List<string> documentHeaders,
            ref string m_error_preamble,
            ref bool blnAnyErrors
        )
        {

            try
            {

                //Populate_DAY_ID_Hash(strConn1);

                Workbook workbook = new Workbook();
                workbook.Settings.MemorySetting = MemorySetting.MemoryPreference;
                workbook.Worksheets.RemoveAt("Sheet1");

                if (strSupportFilePath.Trim() == "")
                {
                    strSupportFilePath = System.IO.Path.GetDirectoryName(System.Reflection.Assembly.GetExecutingAssembly().Location) + @"\";
                }

                Aspose.Cells.License license = new Aspose.Cells.License();
                license.SetLicense(strSupportFilePath + "Aspose.Cells.lic");

                SqlConnection mcon = new SqlConnection(DBConnStr);

                SqlCommand mcom = mcon.CreateCommand();

                mcon.Open();

                SqlDataReader reader;

                List<TabQuery> tablist = new List<TabQuery>();

                foreach (string sqlQuery in sqlQuerys)
                {
                    mcom.CommandText = sqlQuery;

                    reader = mcom.ExecuteReader();

                    while (reader.Read())
                    {

                        TabQuery tq = new TabQuery();
                        tq.Query = reader.GetValue(0).ToString().Trim();
                        tq.Tabname = reader.GetValue(1).ToString().Trim();

                        tablist.Insert(0, tq);

                    }

                    reader.Close();
                    reader = null;

                }

                mcon.Close();

                foreach (TabQuery tq in tablist)
                {
                    populateWorkbookTabFromQueryWithHeaders(strDBServer, strDBName, strDBUser, strDBPass, tq.Query, tq.Tabname, documentHeaders, ref workbook, "true", ref m_error_preamble, ref blnAnyErrors);
                }

                tablist.Clear();

                //SqlQueries
                foreach (TabQuery tdt in SqlQueries)
                {
                    populateWorkbookTabFromSQLTabQuery(tdt, ref workbook, putTotalsOnTop);
                }

                workbook.Save(completeFileName);
                workbook = null;

                return completeFileName;
            }
            catch (Exception ex)
            {
                m_error_preamble += ex.ToString();
                blnAnyErrors = true;
                throw (ex);
            }
        }


        public void populateWorkbookTabFromSQLTabQuery(
            TabQuery sqlTabQuery,
            ref Workbook workbook,
            string putTotalsOnTop
        )
        {

            SqlConnection sqlConnection = new SqlConnection(sqlTabQuery.ConnectionString);

            string cmdSQL = sqlTabQuery.Query;
            SqlCommand sqlCommand = sqlConnection.CreateCommand(); //new SqlCommand(sqlTabQuery.Query, sqlConnection);

            sqlCommand.CommandText = cmdSQL;


            sqlCommand.CommandTimeout = sqlTabQuery.CommandTimeout;
            sqlConnection.Open();

            SqlDataReader reader = sqlCommand.ExecuteReader();

            Worksheet currWks = workbook.Worksheets[workbook.Worksheets.Add()];

            currWks.Name = sqlTabQuery.Tabname;

            Cells cells = currWks.Cells;
            PageSetup pageSetup = currWks.PageSetup;


            cells = currWks.Cells;

            Range range;

            int rowLimit = 1048570;

            bool bTotalsOnTop = Convert.ToBoolean(putTotalsOnTop);

            int iLastRow = bTotalsOnTop ? 2 : 0;

            int sheetCount = 0;

            List<int> dollarColumns = new List<int>();

            int[] column_max_length = new int[reader.FieldCount];
            string[] column_format_directive = new string[reader.FieldCount];

            int c1;

            string type = "";

            Style dollarstyle = cells[iLastRow, 1].GetStyle();

            dollarstyle.Custom = "#,##0.00;[Red](#,##0.00)";

            c1 = 0;
            for (int i = 0; i < reader.FieldCount; i++)
            {

                string RawHeader = reader.GetName(i).ToString().Trim();

                string[] hdrArray = RawHeader.Split('~');

                string header = hdrArray[0];

                string headerName = hdrArray[0];

                if (hdrArray.Length > 1)
                {

                    string formatDirective = hdrArray[1];

                    column_format_directive[i] = formatDirective;

                    if (formatDirective.ToLower().Trim() == "dollars")
                    {
                        if (!dollarColumns.Contains(i))
                        {
                            dollarColumns.Add(i);
                        }
                    }


                }
                else
                {
                    column_format_directive[i] = "";
                }

                cells[iLastRow, c1].PutValue(header);

                column_max_length[i] = reader.GetName(i).ToString().Split('~')[0].Trim().Length;

                c1++;

            }


            iLastRow++;

            double dblvalue = 0;


            while (reader.Read())
            {

                for (int i = 0; i < reader.FieldCount; i++)
                {



                    //check for columnwidth
                    if (column_max_length[i] < reader.GetValue(i).ToString().Trim().Length)
                        column_max_length[i] = reader.GetValue(i).ToString().Trim().Length;


                    type = reader.GetFieldType(i).ToString();

                    if (!reader.GetValue(i).ToString().Trim().Equals(""))
                    {


                        if (type.ToLower() == "system.string" || type.ToLower() == "system.datetime")
                        {



                            if (column_format_directive[i].ToLower() == "dollars" && double.TryParse(reader.GetValue(i).ToString(), out dblvalue))
                            {

                                cells[iLastRow, i].PutValue(dblvalue);


                                cells[iLastRow, i].SetStyle(dollarstyle);




                            }
                            else
                            {
                                cells[iLastRow, i].PutValue(reader.GetValue(i).ToString());
                            }

                        }
                        else
                        {


                            if (column_format_directive[i].ToLower() == "dollars" && double.TryParse(reader.GetValue(i).ToString(), out dblvalue))
                            {

                                cells[iLastRow, i].PutValue(dblvalue);


                                cells[iLastRow, i].SetStyle(dollarstyle);




                            }
                            else
                            {
                                cells[iLastRow, i].PutValue(reader.GetValue(i));
                            }

                        }




                    }





                }

                iLastRow++;

                if (iLastRow % 100000 == 0)
                {

                    GC.Collect();
                }

                if (iLastRow.Equals(rowLimit - 2))
                {

                    sheetCount++;


                    //set the column width stuff
                    for (int i = 0; i < column_max_length.Length; i++)
                    {
                        //worksheet.Cells.SetColumnWidth(1, 17.5);
                        // Todo: Guru
                        if (column_max_length[i] + 3 > 255)
                        {
                            currWks.Cells.SetColumnWidth(i, 255);
                        }
                        else
                        {
                            currWks.Cells.SetColumnWidth(i, column_max_length[i] + 3);
                        }
                    }

                    if (bTotalsOnTop)
                    {

                        currWks.FreezePanes(3, 0, 3, 0);

                        //Add filtering.

                        range = cells.CreateRange(2, 1, iLastRow, c1);

                        currWks.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");

                    }
                    else
                    {
                        currWks.FreezePanes(1, 0, 1, 0);

                        //Add filtering.

                        range = cells.CreateRange(1, 1, iLastRow, c1);

                        currWks.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");

                        //end of adding filtering.
                    }


                    //add totals on dollar columns
                    foreach (int dollarColumn in dollarColumns)
                    {

                        range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);

                        string subtotalFormula = "";// "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";


                        if (bTotalsOnTop)
                        {

                            range = cells.CreateRange(3, dollarColumn, iLastRow - 1, 1);
                            subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";

                            cells[1, dollarColumn].Formula = subtotalFormula;
                            Style ms = cells[1, dollarColumn].GetStyle();
                            ms.Custom = "#,##0.00;[Red](#,##0.00)";
                            cells[1, dollarColumn].SetStyle(ms);

                        }
                        else
                        {
                            range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);
                            subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";

                            cells[iLastRow + 1, dollarColumn].Formula = subtotalFormula;
                            Style ms = cells[iLastRow, dollarColumn].GetStyle();
                            ms.Custom = "#,##0.00;[Red](#,##0.00)";
                            cells[iLastRow + 1, dollarColumn].SetStyle(ms);

                        }



                        //addblank row then formula




                    }



                    currWks = workbook.Worksheets[workbook.Worksheets.Add()];
                    currWks.Name = cmdSQL + '_' + sheetCount.ToString();
                    cells = currWks.Cells;

                    iLastRow = bTotalsOnTop ? 2 : 0;

                    c1 = 0;
                    for (int i = 0; i < reader.FieldCount; i++)
                    {
                        cells[iLastRow, c1].PutValue(reader.GetName(i).ToString().Trim());
                        c1++;
                    }

                    iLastRow++;



                }

            }


            //set the column width stuff
            for (int i = 0; i < column_max_length.Length; i++)
            {
                //worksheet.Cells.SetColumnWidth(1, 17.5);
                // Todo: Guru
                if (column_max_length[i] + 3 > 255)
                {
                    currWks.Cells.SetColumnWidth(i, 255);
                }
                else
                {
                    currWks.Cells.SetColumnWidth(i, column_max_length[i] + 3);
                }
            }

            if (bTotalsOnTop)
            {

                currWks.FreezePanes(3, 0, 3, 0);

                //Add filtering.

                range = cells.CreateRange(2, 1, iLastRow, c1);

                currWks.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");

            }
            else
            {
                currWks.FreezePanes(1, 0, 1, 0);

                //Add filtering.

                range = cells.CreateRange(1, 1, iLastRow, c1);

                currWks.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");

                //end of adding filtering.
            }
            iLastRow++;

            //add totals on dollar columns
            foreach (int dollarColumn in dollarColumns)
            {

                range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);

                string subtotalFormula = "";// "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";


                if (bTotalsOnTop)
                {

                    range = cells.CreateRange(3, dollarColumn, iLastRow - 1, 1);
                    subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";

                    cells[1, dollarColumn].Formula = subtotalFormula;
                    Style ms = cells[1, dollarColumn].GetStyle();
                    ms.Custom = "#,##0.00;[Red](#,##0.00)";
                    cells[1, dollarColumn].SetStyle(ms);

                }
                else
                {
                    range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);
                    subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";

                    cells[iLastRow + 1, dollarColumn].Formula = subtotalFormula;
                    Style ms = cells[iLastRow, dollarColumn].GetStyle();
                    ms.Custom = "#,##0.00;[Red](#,##0.00)";
                    cells[iLastRow + 1, dollarColumn].SetStyle(ms);

                }


            }
            //end of reader.read

            reader.Close();
            reader.Dispose();
            reader = null;

            sqlCommand.Dispose();
            sqlCommand = null;
            sqlConnection.Close();
            sqlConnection.Dispose();
            sqlConnection = null;
            //end of connection


        }


        public static void populateWorkbookTabFromQueryWithHeaders(
            string strDBServer,
            string strDBName,
            string strDBUser,
            string strDBPass,
            string sqlQuery,
            string sheetName,
            List<string> lHeaders,
            ref Workbook workbook,
            string putTotalsOnTop,
            ref string m_error_preamble,
            ref bool blnAnyErrors
        )
        {

            var rdr = new AppSettingsReader();


            SqlConnection mCon = new SqlConnection(DBConnStr);

            //string sheetName = teradataTabQuery.Tabname;
            SqlCommand sqlCommand = new SqlCommand(sqlQuery, mCon);

            sqlCommand.CommandTimeout = 0;

            sqlCommand.CommandText = sqlQuery;

            mCon.Open();

            SqlDataReader reader = sqlCommand.ExecuteReader();

            Worksheet currWks = workbook.Worksheets[workbook.Worksheets.Add()];

            currWks.Name = sheetName;

            Cells cells = currWks.Cells;
            PageSetup pageSetup = currWks.PageSetup;


            cells = currWks.Cells;

            Range range;

            int rowLimit = 1048570;

            bool bTotalsOnTop = Convert.ToBoolean(putTotalsOnTop);

            int iLastRow = bTotalsOnTop ? 2 : 0;

            int sheetCount = 0;

            List<int> dollarColumns = new List<int>();

            int[] column_max_length = new int[reader.FieldCount];
            string[] column_format_directive = new string[reader.FieldCount];

            int c1;

            string type = "";

            Style dollarstyle = cells[iLastRow, 1].GetStyle();

            dollarstyle.Custom = "#,##0.00;[Red](#,##0.00)";

            c1 = 0;


            #region put headers in
            int hRegionBegin = 0;
            int hRegionEnd = 0;

            foreach (string sheader in lHeaders)
            {

                cells[hRegionEnd, c1].PutValue(sheader);

                range = cells.CreateRange(hRegionEnd, 0, 1, 5);
                range.Merge();

                hRegionEnd++;

            }


            iLastRow = iLastRow + hRegionEnd;


            #endregion



            for (int i = 0; i < reader.FieldCount; i++)
            {

                string RawHeader = reader.GetName(i).ToString().Trim();

                string[] hdrArray = RawHeader.Split('~');

                string header = hdrArray[0];

                string headerName = hdrArray[0];

                if (hdrArray.Length > 1)
                {

                    string formatDirective = hdrArray[1];

                    column_format_directive[i] = formatDirective;

                    if (formatDirective.ToLower().Trim() == "dollars")
                    {
                        if (!dollarColumns.Contains(i))
                        {
                            dollarColumns.Add(i);
                        }
                    }


                }
                else
                {
                    column_format_directive[i] = "";
                }

                cells[iLastRow, c1].PutValue(header);

                column_max_length[i] = reader.GetName(i).ToString().Split('~')[0].Trim().Length;

                c1++;

            }


            iLastRow++;

            double dblvalue = 0;


            while (reader.Read())
            {

                for (int i = 0; i < reader.FieldCount; i++)
                {



                    //check for columnwidth
                    if (column_max_length[i] < reader.GetValue(i).ToString().Trim().Length)
                        column_max_length[i] = reader.GetValue(i).ToString().Trim().Length;


                    type = reader.GetFieldType(i).ToString();

                    if (!reader.GetValue(i).ToString().Trim().Equals(""))
                    {


                        if (type.ToLower() == "system.string" || type.ToLower() == "system.datetime")
                        {

                            if (column_format_directive[i].ToLower() == "dollars" && double.TryParse(reader.GetValue(i).ToString(), out dblvalue))
                            {

                                cells[iLastRow, i].PutValue(dblvalue);

                                cells[iLastRow, i].SetStyle(dollarstyle);

                            }
                            else
                            {
                                cells[iLastRow, i].PutValue(reader.GetValue(i).ToString().Trim());
                            }

                        }
                        else
                        {


                            if (column_format_directive[i].ToLower() == "dollars" && double.TryParse(reader.GetValue(i).ToString(), out dblvalue))
                            {

                                cells[iLastRow, i].PutValue(dblvalue);

                                cells[iLastRow, i].SetStyle(dollarstyle);

                            }
                            else
                            {
                                cells[iLastRow, i].PutValue(reader.GetValue(i).ToString().Trim());
                            }

                        }




                    }





                }

                iLastRow++;

                if (iLastRow % 100000 == 0)
                {

                    GC.Collect();
                }

                if (iLastRow.Equals(rowLimit - 2))
                {

                    sheetCount++;

                    //set the column width stuff
                    for (int i = 0; i < column_max_length.Length; i++)
                    {
                        //worksheet.Cells.SetColumnWidth(1, 17.5);
                        // Todo: Guru
                        if (column_max_length[i] + 3 > 255)
                        {
                            currWks.Cells.SetColumnWidth(i, 255);
                        }
                        else
                        {
                            currWks.Cells.SetColumnWidth(i, column_max_length[i] + 3);
                        }
                    }

                    if (bTotalsOnTop)
                    {

                        currWks.FreezePanes(hRegionEnd + 3, 0, hRegionEnd + 3, 0);

                        //Add filtering.

                        range = cells.CreateRange(hRegionEnd + 3, 1, iLastRow, c1);

                        currWks.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");

                    }
                    else
                    {
                        currWks.FreezePanes(hRegionEnd + 1, 0, hRegionEnd + 1, 0);

                        //Add filtering.

                        range = cells.CreateRange(hRegionEnd + 1, 1, iLastRow, c1);

                        currWks.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");

                        //end of adding filtering.
                    }


                    //add totals on dollar columns
                    foreach (int dollarColumn in dollarColumns)
                    {

                        range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);

                        string subtotalFormula = "";// "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";


                        if (bTotalsOnTop)
                        {

                            range = cells.CreateRange(hRegionEnd + 3, dollarColumn, iLastRow - 1, 1);

                            if (dollarColumn != 2)
                            {
                                subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";
                            }
                            else
                            {
                                subtotalFormula = "=SUBTOTAL(9," + range.ToString().Split('!')[1].Replace("]", "").Trim() + ")";
                            }

                            cells[hRegionEnd + 1, dollarColumn].Formula = subtotalFormula;
                            Style ms = cells[1, dollarColumn].GetStyle();
                            ms.Custom = "#,##0.00;[Red](#,##0.00)";
                            cells[hRegionEnd + 1, dollarColumn].SetStyle(ms);

                        }
                        else
                        {
                            range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);


                            if (dollarColumn != 2)
                            {
                                subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";
                            }
                            else
                            {
                                subtotalFormula = "=SUBTOTAL(9," + range.ToString().Split('!')[1].Replace("]", "").Trim() + ")";
                            }



                            cells[iLastRow + 1, dollarColumn].Formula = subtotalFormula;
                            Style ms = cells[iLastRow, dollarColumn].GetStyle();
                            ms.Custom = "#,##0.00;[Red](#,##0.00)";
                            cells[iLastRow + 1, dollarColumn].SetStyle(ms);

                        }



                        //addblank row then formula




                    }



                    currWks = workbook.Worksheets[workbook.Worksheets.Add()];
                    currWks.Name = sheetName + '_' + sheetCount.ToString();
                    cells = currWks.Cells;

                    iLastRow = bTotalsOnTop ? 2 : 0;

                    hRegionBegin = 0;
                    hRegionEnd = 0;

                    c1 = 0;

                    foreach (string sheader in lHeaders)
                    {

                        cells[hRegionEnd, c1].PutValue(sheader);

                        range = cells.CreateRange(hRegionEnd, 0, 1, 5);
                        range.Merge();

                        hRegionEnd++;


                    }


                    iLastRow = iLastRow + hRegionEnd;



                    for (int i = 0; i < reader.FieldCount; i++)
                    {
                        cells[iLastRow, c1].PutValue(reader.GetName(i).ToString().Trim());
                        c1++;
                    }

                    iLastRow++;



                }

            }


            //set the column width stuff
            for (int i = 0; i < column_max_length.Length; i++)
            {
                //worksheet.Cells.SetColumnWidth(1, 17.5);
                // Todo: Guru
                if (column_max_length[i] + 3 > 255)
                {
                    currWks.Cells.SetColumnWidth(i, 255);
                }
                else
                {
                    currWks.Cells.SetColumnWidth(i, column_max_length[i] + 3);
                }
            }

            if (bTotalsOnTop)
            {

                currWks.FreezePanes(hRegionEnd + 3, 0, hRegionEnd + 3, 0);

                //Add filtering.

                range = cells.CreateRange(hRegionEnd + 2, 1, iLastRow, c1);

                currWks.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");

            }
            else
            {

                currWks.FreezePanes(hRegionEnd + 1, 0, hRegionEnd + 1, 0);

                //Add filtering.

                range = cells.CreateRange(hRegionEnd + 1, 1, iLastRow, c1);

                currWks.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");

                //end of adding filtering.
            }
            iLastRow++;

            //add totals on dollar columns
            foreach (int dollarColumn in dollarColumns)
            {

                range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);

                string subtotalFormula = "";// "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";


                if (bTotalsOnTop)
                {

                    range = cells.CreateRange(hRegionEnd + 3, dollarColumn, iLastRow - 1, 1);

                    if (dollarColumn != 2)
                    {
                        subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";
                    }
                    else
                    {
                        subtotalFormula = "=SUBTOTAL(9," + range.ToString().Split('!')[1].Replace("]", "").Trim() + ")";
                    }


                    cells[hRegionEnd + 1, dollarColumn].Formula = subtotalFormula;
                    Style ms = cells[1, dollarColumn].GetStyle();
                    ms.Custom = "#,##0.00;[Red](#,##0.00)";
                    cells[hRegionEnd + 1, dollarColumn].SetStyle(ms);

                }
                else
                {
                    range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);

                    if (dollarColumn != 2)
                    {
                        subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";
                    }
                    else
                    {
                        subtotalFormula = "=SUBTOTAL(9," + range.ToString().Split('!')[1].Replace("]", "").Trim() + ")";
                    }


                    cells[iLastRow + 1, dollarColumn].Formula = subtotalFormula;
                    Style ms = cells[iLastRow, dollarColumn].GetStyle();
                    ms.Custom = "#,##0.00;[Red](#,##0.00)";
                    cells[iLastRow + 1, dollarColumn].SetStyle(ms);

                }


            }
            //end of reader.read

            reader.Close();
            reader.Dispose();
            reader = null;

            sqlCommand.Dispose();
            sqlCommand = null;
            mCon.Close();
            mCon.Dispose();
            mCon = null;
            //end of connection






        }





    }

}
