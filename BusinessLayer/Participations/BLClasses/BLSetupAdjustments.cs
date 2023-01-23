using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Data;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLSetupAdjustments : IBLSetupAdjustments
    {
        private readonly ISetupAdjustmentsRepository _SetupAdjustmentsRepo;

        public BLSetupAdjustments(ISetupAdjustmentsRepository SetupAdjustmentsRepo)
        {
            _SetupAdjustmentsRepo = SetupAdjustmentsRepo;
        }

        public List<SetupAdjustmentsEntity> GetRecordList(SetupAdjustmentsEntity searchContext, ExceptionMessage message)
        {
            List<SetupAdjustmentsEntity> modelData = new List<SetupAdjustmentsEntity>();
            List<SetupAdjustmentsEntity> objData = new List<SetupAdjustmentsEntity>();
            objData.Add(new SetupAdjustmentsEntity());
            var dsData = _SetupAdjustmentsRepo.GetSPDataSet(new { @Pstmt_id = searchContext.StatementId, @Pday_dt = searchContext.DayDate }, true, message);
            if (dsData != null)                          
                objData[0].FormatDynamicData = PrepaireGridData(dsData.Entity.Tables[0]);            
            return objData;
        }

        private DataTable PrepaireGridData(DataTable ds)
        {
            DataTable outputTable = new DataTable();
            List<string> columnName = new List<string>();
            int no_of_cols = 0;
            string oldRow = "nothingatall";
            foreach (DataRow row in ds.Rows)
            {
                if ((row[1] == DBNull.Value ? oldRow == null : row[1].ToString().Trim() == oldRow) || oldRow == "nothingatall")
                    no_of_cols = no_of_cols + 1;
                else
                    break;
                oldRow = row[1] == DBNull.Value ? null : row[1].ToString().Trim();
            }

            int row_loops = ((ds.Rows.Count + 1) / no_of_cols) - 1;
            int col_loops = (ds.Columns.Count) + (no_of_cols - 2);

            int unique_row = 0;
            int next_row;
            oldRow = "nothingatall";
            for (int i = 0; i <= row_loops + 1; i++)
            {
                outputTable.Rows.Add();
            }
            for (int i = 0; i <= 4; i++)
            {
                columnName.Add("");
                if (i == 0)
                    outputTable.Columns.Add("Description");
                else if (i == 1)
                    outputTable.Columns.Add("RowNbr");
                else
                    outputTable.Columns.Add("");
            }
            oldRow = "nothingatall";
            foreach (DataRow row in ds.Rows)
            {
                if ((row[1] == DBNull.Value ? oldRow == null : row[1].ToString().Trim() == oldRow) || oldRow == "nothingatall")
                {
                    outputTable.Columns.Add(row[5].ToString().Trim().Replace(" ", ""));
                    columnName.Add(row[5].ToString().Trim());
                }
                else
                    break;
                oldRow = row[1] == DBNull.Value ? null : row[1].ToString().Trim();
            }
            oldRow = "nothingatall";
            int iRow = 0;
            foreach (DataRow row in ds.Rows)
            {
                if ((row[1] == DBNull.Value ? oldRow == null : row[1].ToString().Trim() == oldRow) && unique_row > 0)
                    unique_row = unique_row - 1;

                if ((row[1] == DBNull.Value ? oldRow != null : row[1].ToString().Trim() != oldRow))
                {
                    for (int iCol = 0; iCol < 3; iCol++)
                    {
                        outputTable.Rows[unique_row][iCol] = ds.Rows[iRow][iCol].ToString().Trim();
                    }
                    for (int ctr = 1; ctr <= no_of_cols; ctr++)
                    {
                        outputTable.Rows[unique_row][4] = outputTable.Rows[unique_row][4].ToString().Trim() + ds.Rows[iRow + ctr - 1][4].ToString().Trim();
                    }
                    next_row = 0;
                    for (int iCol = 5; iCol < col_loops; iCol++)
                    {
                        outputTable.Rows[unique_row][iCol] = ds.Rows[iRow + next_row][6] == DBNull.Value ? null : ds.Rows[iRow + next_row][6].ToString().Trim();
                        next_row = next_row + 1;
                    }
                }
                oldRow = row[1] == DBNull.Value ? null : row[1].ToString().Trim();
                unique_row = unique_row + 1;
                iRow++;
            }
            for (int iCol = 5; iCol < col_loops; iCol++)
                outputTable.Rows[row_loops + 1][iCol] = columnName[iCol];
            return outputTable;
        }
    }

    public class BLSetupAdjustmentItemList : IBLSetupAdjustmentItemList
    {
        private readonly ISetupAdjustmentItemListRepository _SetupAdjustmentItemListRepo;

        public BLSetupAdjustmentItemList(ISetupAdjustmentItemListRepository SetupAdjustmentItemListRepo)
        {
            _SetupAdjustmentItemListRepo = SetupAdjustmentItemListRepo;
        }

        public List<SetupAdjustmentItemListEntity> GetRecordList(SetupAdjustmentItemListEntity searchContext, ExceptionMessage message)
        {
            return _SetupAdjustmentItemListRepo.GetSPData(new
            {
                @Pstmt_id = searchContext.StmtId,
                @Pitem_cd = searchContext.ItemCode,
                @Pday_dt = searchContext.DayDate
            }, true, message).EntityList;
        }
    }
}
