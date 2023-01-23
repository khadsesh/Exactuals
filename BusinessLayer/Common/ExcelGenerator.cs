using Aspose.Cells;
using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;

namespace BusinessLayer.Common
{
    public static class ExcelGenerator
    {
        #region Constant
        public const string DollarFormat = "#,##0.00;[Red](#,##0.00)";
        #endregion

        public static void RemoveDefaultWorksheet(this Workbook workbook)
        {
            workbook.Worksheets.RemoveAt("Sheet1");
        }

        public static void SetAsposeLicense(License license, string path)
        {
            license.SetLicense(path);
        }

        public static void SetColumnWidth(this Worksheet currentWorksheet, int[] columnMaxLength)
        {
            for (int i = 0; i < columnMaxLength.Length; i++)
            {
                if (columnMaxLength[i] + 3 > 255)
                    currentWorksheet.Cells.SetColumnWidth(i, 255);
                else
                    currentWorksheet.Cells.SetColumnWidth(i, columnMaxLength[i] + 3);
            }
        }

        public static Range AddFilter(this Worksheet currentWorksheet, Cells cells, bool putTotalsOnTop, int iLastRow, int count)
        {
            Range range;
            if (putTotalsOnTop)
            {
                currentWorksheet.FreezePanes(3, 0, 3, 0);
                range = cells.CreateRange(2, 1, iLastRow, count);
                currentWorksheet.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");
            }
            else
            {
                currentWorksheet.FreezePanes(1, 0, 1, 0);
                range = cells.CreateRange(1, 1, iLastRow, count);
                currentWorksheet.AutoFilter.Range = range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim().Replace("2", "1");
            }
            return range;
        }

        public static void AddTotalOnDollarColumn(this Worksheet currentWorksheet, Cells cells, List<int> dollarColumns, int iLastRow, bool putTotalsOnTop, string dollarFormat)
        {
            Range range;
            foreach (int dollarColumn in dollarColumns)
            {
                range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);
                string subtotalFormula = "";
                if (putTotalsOnTop)
                {
                    range = cells.CreateRange(3, dollarColumn, iLastRow - 1, 1);
                    if (dollarColumn != 2)
                        subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";
                    else
                        subtotalFormula = "=SUBTOTAL(9," + range.ToString().Split('!')[1].Replace("]", "").Trim() + ")";
                    cells[1, dollarColumn].Formula = subtotalFormula;
                    Style ms = cells[1, dollarColumn].GetStyle();
                    ms.Custom = dollarFormat;
                    cells[1, dollarColumn].SetStyle(ms);
                }
                else
                {
                    range = cells.CreateRange(1, dollarColumn, iLastRow - 1, 1);
                    if (dollarColumn != 2)
                        subtotalFormula = "=SUBTOTAL(9," + range.ToString().Replace("!B", "!A").Split('!')[1].Replace("]", "").Trim() + ")";
                    else
                        subtotalFormula = "=SUBTOTAL(9," + range.ToString().Split('!')[1].Replace("]", "").Trim() + ")";
                    cells[iLastRow + 1, dollarColumn].Formula = subtotalFormula;
                    Style ms = cells[iLastRow, dollarColumn].GetStyle();
                    ms.Custom = dollarFormat;
                    cells[iLastRow + 1, dollarColumn].SetStyle(ms);
                }
            }
        }

        public static List<T> ReadExcelToList<T>(string fileName, string pathName, string tabName) where T : EFIndexedListItem
        {
            Workbook workbook = new Workbook(pathName + fileName);
            Worksheet worksheet = workbook.Worksheets[tabName];
            Cells cells = worksheet.Cells;
            List<T> entityList = new List<T>();
            int maxDataRow = workbook.Worksheets[tabName].Cells.MaxDataRow + 1;
            int maxDataColumn = workbook.Worksheets[tabName].Cells.MaxDataColumn + 1;
            object[,] excelRawDataList = worksheet.Cells.ExportArray(0, 0, maxDataRow, maxDataColumn);
            var entityPropertiesList = typeof(T).GetProperties().ToList();
            for (int i = 1; i < maxDataRow; i++)
            {
                T ObjspResult = (T)Activator.CreateInstance(typeof(T));
                for (int j = 0; j < maxDataColumn; j++)
                {
                    PropertyInfo entityPropertyInfo = ObjspResult.GetType().GetProperty(entityPropertiesList[j].Name);
                    Type propType = Nullable.GetUnderlyingType(entityPropertyInfo.PropertyType) ?? entityPropertyInfo.PropertyType;
                    if (null != entityPropertyInfo && entityPropertyInfo.CanWrite)
                    {
                        object cellValue = (excelRawDataList[i, j] == null) ? null : Convert.ChangeType(excelRawDataList[i, j], propType);
                        entityPropertiesList[j].SetValue(ObjspResult, cellValue, null);
                    }
                }
                entityList.Add(ObjspResult);
            }
            if (entityList.Count > 0)
                for (int i = 0; i < entityList.Count; i++)
                    entityList[i].Id = i;
            return entityList;
        }
    }
}
