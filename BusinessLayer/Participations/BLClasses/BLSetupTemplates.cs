using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    #region Fee Template
    public class BLSetupTempFeeTemplate : IBLSetupTempFeeTemplate
    {
        private readonly ISetupTempFeeTemplateRepository _ISetupTempFeeTempRepo;
        private readonly ISetupTempFeeTemplateSaveAsDetailRepository _SetupTempFeeTemplateSaveAsDetailRepo;
        private readonly ISetupTempFeeTemplateSaveAsUpdateRepository _SetupTempFeeTemplateSaveAsUpdateRepo;
        private readonly ISetupTempFeeTemplateDetailRepository _SetupTempFeeTemplateDetailRepo;
        private readonly ISetupTempFeeTemplateAUDRepository _SetupTempFeeTemplateAUDRepo;
        public BLSetupTempFeeTemplate(ISetupTempFeeTemplateRepository SetupTempFeeTempRepo, ISetupTempFeeTemplateSaveAsDetailRepository SetupTempFeeTemplateSaveAsDetailRepo, ISetupTempFeeTemplateSaveAsUpdateRepository SetupTempFeeTemplateSaveAsUpdateRepo, ISetupTempFeeTemplateDetailRepository SetupTempFeeTemplateDetailRepo, ISetupTempFeeTemplateAUDRepository SetupTempFeeTemplateAUDRepo)
        {
            _ISetupTempFeeTempRepo = SetupTempFeeTempRepo;
            _SetupTempFeeTemplateSaveAsDetailRepo = SetupTempFeeTemplateSaveAsDetailRepo;
            _SetupTempFeeTemplateSaveAsUpdateRepo = SetupTempFeeTemplateSaveAsUpdateRepo;
            _SetupTempFeeTemplateDetailRepo = SetupTempFeeTemplateDetailRepo;
            _SetupTempFeeTemplateAUDRepo = SetupTempFeeTemplateAUDRepo;
        }

        public List<SetupTempFeeTemplateEntity> GetRecordList(SetupTempFeeTemplateEntity searchContext, ExceptionMessage message)
        {
            return _ISetupTempFeeTempRepo.GetSPData(new { @PFee_desc = DBNull.Value }, message).EntityList;
        }

        public SetupTempFeeTemplateEntity GetRecordDetail(SetupTempFeeTemplateEntity searchContext, ExceptionMessage message)
        {
            SetupTempFeeTemplateEntity ModelData = new SetupTempFeeTemplateEntity();
            if (searchContext.ActionType == "SaveAs")
            {
                MainViewModel<SetupTempFeeTemplateEntity> SetupTempFeeTemplateEntity = _SetupTempFeeTemplateSaveAsDetailRepo.GetSPData(new { @PFee_template_id = searchContext.FeeTemplateId }, message);
                ModelData = SetupTempFeeTemplateEntity.EntityList != null ? SetupTempFeeTemplateEntity.EntityList.FirstOrDefault() : null;
            }
            else
            {
                MainViewModel<SetupTempFeeTemplateEntity> SetupTempFeeTemplateDetailEntity = _SetupTempFeeTemplateDetailRepo.GetSPData(new { @PFee_id = searchContext.FeeTemplateId }, message);
                ModelData = SetupTempFeeTemplateDetailEntity.EntityList != null ? SetupTempFeeTemplateDetailEntity.EntityList.FirstOrDefault() : null;
            }
            return ModelData;
        }

        public SetupTempFeeTemplateEntity Update(SetupTempFeeTemplateEntity updateEntity, ExceptionMessage message)
        {
            if (updateEntity.ActionType == "SaveAs")
                return _SetupTempFeeTemplateSaveAsUpdateRepo.SaveUpdateDeleteSPData(new { @PFee_ID = updateEntity.FeeTemplateId, @PFee_template_desc = updateEntity.FeeTemplateDescription }, true, message).Entity;
            else
                return _SetupTempFeeTemplateAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        public void Add(SetupTempFeeTemplateEntity newEntity, ExceptionMessage message)
        {
            _SetupTempFeeTemplateAUDRepo.SaveUpdateDeleteSPData(SetParams(newEntity, BusinessUtilities.Add), true, message);
        }
        public SetupTempFeeTemplateEntity Delete(SetupTempFeeTemplateEntity deleteEntity, ExceptionMessage message)
        {
            return _SetupTempFeeTemplateAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message).Entity;
        }

        private object SetParams(SetupTempFeeTemplateEntity newEntity, char v)
        {
            return new
            {
                @PFee_template_desc = newEntity.FeeTemplateDescription,
                @PEff_dt = newEntity.EffectiveDateFormatted,
                @PExp_dt = newEntity.ExpirationDateFormatted,
                @PTerr_Template_id = newEntity.TerritoryTemplateId,
                @PDefault_fee_temp_ind = newEntity.DefaultFeeTemplateIndicator,
                @PFee_ID = newEntity.FeeTemplateId,
                @PAction = v
            };
        }
    }
    #endregion

    #region Territory Template
    public class BLSetupTempTerrTemplate : IBLSetupTempTerrTemplate
    {
        private readonly ISetupTempTerrTemplateRepository _SetupTempTerrTempRepo;
        ISetupTempTerrTemplateDetailRepository _SetupTempTerrTemplateDetailRepo;
        ISetupTempTerrTemplateAUDRepository _SetupTempTerrTemplateAUDRepo;
        ISetupTempTerrTemplateSaveAsRepository _SetupTempTerrTemplateSaveAsRepo;

        public BLSetupTempTerrTemplate(ISetupTempTerrTemplateRepository SetupTempTerrTempRepo, ISetupTempTerrTemplateDetailRepository SetupTempTerrTemplateDetailRepo, ISetupTempTerrTemplateAUDRepository SetupTempTerrTemplateAUDRepo, ISetupTempTerrTemplateSaveAsRepository SetupTempTerrTemplateSaveAsRepo)
        {
            _SetupTempTerrTempRepo = SetupTempTerrTempRepo;
            _SetupTempTerrTemplateDetailRepo = SetupTempTerrTemplateDetailRepo;
            _SetupTempTerrTemplateAUDRepo = SetupTempTerrTemplateAUDRepo;
            _SetupTempTerrTemplateSaveAsRepo = SetupTempTerrTemplateSaveAsRepo;
        }

        public List<SetupTempTerrTemplateEntity> GetRecordList(SetupTempTerrTemplateEntity searchContext, ExceptionMessage message)
        {
            return _SetupTempTerrTempRepo.GetSPData(new { @Plistnull = searchContext.ListNull, @PAppl_Id = searchContext.ApplicationId }, message).EntityList;
        }
        public SetupTempTerrTemplateEntity GetRecordDetail(SetupTempTerrTemplateEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupTempTerrTemplateEntity> ModelData = _SetupTempTerrTemplateDetailRepo.GetSPData(new { @Pterr_template_id = searchContext.TerritoryTemplateId }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
        public void Add(SetupTempTerrTemplateEntity newEntity, ExceptionMessage message)
        {
            _SetupTempTerrTemplateAUDRepo.SaveUpdateDeleteSPData(SetParams(newEntity, BusinessUtilities.Add), true, message);
        }
        public SetupTempTerrTemplateEntity Update(SetupTempTerrTemplateEntity updateEntity, ExceptionMessage message)
        {
            if (updateEntity.SaveAs)
                return _SetupTempTerrTemplateSaveAsRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
            else
                return _SetupTempTerrTemplateAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }
        public SetupTempTerrTemplateEntity Delete(SetupTempTerrTemplateEntity deleteEntity, ExceptionMessage message)
        {
            return _SetupTempTerrTemplateAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message).Entity;
        }
        private object SetParams(SetupTempTerrTemplateEntity entity, char action)
        {
            return new
            {
                @Pterr_appl_id = entity.ApplicationId,
                @Pterr_template_id = entity.TerritoryTemplateId,
                @Ptempl_desc = entity.TerritoryTemplateDescription,
                @Peff_dt = entity.EffectiveDateFormatted,
                @Pexp_dt = entity.ExpirationDateFormatted,
                @Paction = entity.SaveAs ? "sa" : action.ToString()
            };
        }
    }
    #endregion

    #region Terr Template Territory
    public class BLSetupTempTerrTemplateTerritory : IBLSetupTempTerrTemplateTerritory
    {
        private readonly ISetupTempTerrTemplateTerrListRepository _SetupTempTerrTemplateTerrListRepo;
        private readonly ISetupTempTerrTemplateTerrMoveToUpdateRepository _SetupTempTerrTemplateTerrMoveToUpdateRepo;
        private readonly ISetupTempTerrTemplateTerrIdentifyNewListRepository _SetupTempTerrTemplateTerrIdentifyNewListRepo;
        private readonly ISetupTempTerrTemplateTerrIdentifyNewUpdateRepository _SetupTempTerrTemplateTerrIdentifyNewUpdateRepo;
        private readonly ISetupTempTerrTemplateTerrDetailRepository _SetupTempTerrTemplateTerrDetailRepo;
        private readonly ISetupTempTerrTemplateTerrADURepository _SetupTempTerrTemplateTerrADURepo;

        public BLSetupTempTerrTemplateTerritory(ISetupTempTerrTemplateTerrListRepository SetupTempTerrTemplateTerrListRepo,
            ISetupTempTerrTemplateTerrMoveToUpdateRepository SetupTempTerrTemplateTerrMoveToUpdateRepo,
            ISetupTempTerrTemplateTerrIdentifyNewListRepository SetupTempTerrTemplateTerrIdentifyNewListRepo, ISetupTempTerrTemplateTerrIdentifyNewUpdateRepository SetupTempTerrTemplateTerrIdentifyNewUpdateRepo,
             ISetupTempTerrTemplateTerrDetailRepository SetupTempTerrTemplateTerrDetailRepo, ISetupTempTerrTemplateTerrADURepository SetupTempTerrTemplateTerrADURepo)
        {
            _SetupTempTerrTemplateTerrListRepo = SetupTempTerrTemplateTerrListRepo;
            _SetupTempTerrTemplateTerrMoveToUpdateRepo = SetupTempTerrTemplateTerrMoveToUpdateRepo;
            _SetupTempTerrTemplateTerrIdentifyNewListRepo = SetupTempTerrTemplateTerrIdentifyNewListRepo;
            _SetupTempTerrTemplateTerrIdentifyNewUpdateRepo = SetupTempTerrTemplateTerrIdentifyNewUpdateRepo;
            _SetupTempTerrTemplateTerrDetailRepo = SetupTempTerrTemplateTerrDetailRepo;
            _SetupTempTerrTemplateTerrADURepo = SetupTempTerrTemplateTerrADURepo;
        }

        public TerritoryHierarchyEntity GetRecordDetail(TerritoryHierarchyEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<TerritoryHierarchyEntity> ModelData = _SetupTempTerrTemplateTerrDetailRepo.GetSPData(new { @Pterr_template_id = searchContext.TerrTemplateId, @Pterr_cd = searchContext.TerritoryCode }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
        public void Add(TerritoryHierarchyEntity entity, ExceptionMessage message)
        {
            _SetupTempTerrTemplateTerrADURepo.SaveUpdateDeleteSPData(SetParams(entity, BusinessUtilities.Add), true, message);
        }
        public TerritoryHierarchyEntity Update(TerritoryHierarchyEntity entity, ExceptionMessage message)
        {
            return _SetupTempTerrTemplateTerrADURepo.SaveUpdateDeleteSPData(SetParams(entity, BusinessUtilities.Edit), true, message).Entity;
        }
        public TerritoryHierarchyEntity Delete(TerritoryHierarchyEntity entity, ExceptionMessage message)
        {
            return _SetupTempTerrTemplateTerrADURepo.SaveUpdateDeleteSPData(SetParams(entity, BusinessUtilities.Delete), true, message).Entity;
        }

        public List<TerritoryHierarchyTreeModel> GetRecordList(TerritoryHierarchyTreeModel searchContext, ExceptionMessage message)
        {
            return _SetupTempTerrTemplateTerrListRepo.GetSPData(new { @Pterr_template_id = searchContext.TerrTemplateId, @root_terr_cd = searchContext.RootTerritoryCode }, true, message).EntityList;
        }
        public TerritoryHierarchyEntity MoveTo(List<TerritoryHierarchyEntity> moveToEntity, ExceptionMessage message)
        {
            return _SetupTempTerrTemplateTerrMoveToUpdateRepo.SaveUpdateDeleteSPData(new
            {
                @Pcopymove_ind = moveToEntity[0].MoveCopyIndicator,
                @Pterr_template_id = moveToEntity[0].TerrTemplateId,
                @Psrc_terr_root_cd = moveToEntity[0].RootTerritoryCode,
                @Psrc_terr_cd = moveToEntity[0].TerritoryCode,
                @Psrc_terr_type_cd = moveToEntity[0].TerritoryTypeCode,
                @Pdest_terr_root_cd = moveToEntity[1].RootTerritoryCode,
                @Pdest_terr_cd = moveToEntity[1].TerritoryCode,
                @Pdest_terr_type_cd = moveToEntity[1].TerritoryTypeCode,
                @Psuper_terr_cd = moveToEntity[1].RootTerritoryCode
            }, true, message).Entity;
        }

        public List<TerritoryHierarchyEntity> GetRecordListIdentifyNew(TerritoryHierarchyTreeModel searchContext, ExceptionMessage message)
        {
            return _SetupTempTerrTemplateTerrIdentifyNewListRepo.GetSPData(new { @Pterr_template_id = searchContext.TerrTemplateId }, true, message).EntityList;
        }

        public TerritoryHierarchyEntity IdentifyNewUpdate(TerritoryHierarchyEntity identifyNewEntity, ExceptionMessage message)
        {
            return _SetupTempTerrTemplateTerrIdentifyNewUpdateRepo.SaveUpdateDeleteSPData(new
            {
                @Pterr_template_id = identifyNewEntity.TerrTemplateId,
                @Pera_terr_cd = identifyNewEntity.TerritoryCode,
                @Ptemplate_parent_terr_cd = identifyNewEntity.RootTerritoryCode,
                @Plvl_no = identifyNewEntity.LevelNo
            }, true, message).Entity;
        }
        private object SetParams(TerritoryHierarchyEntity newEntity, char action)
        {
            return new
            {
                @Pterr_template_id = newEntity.TerrTemplateId,
                @Pterr_cd = newEntity.TerritoryCode,
                @Plang_cd = newEntity.LanguageCode,
                @Pshort_nm = newEntity.ShortName,
                @Pterr_nm = newEntity.LongName,
                @Pterr_type_cd = newEntity.TerritoryTypeCode,
                @PAction = action
            };
        }
    }
    #endregion

    #region Temp template Mgmt
    public class BLSetupTempTerrTemplateMgmt : IBLSetupTempTerrTemplateMgmt
    {
        private readonly ISetupTempTerrTemplateMgmtListRepository _SetupTempTerrTemplateMgmtListRepo;
        private readonly ISetupTempTerrTemplateMgmtDetailRepository _SetupTempTerrTemplateMgmtDetailRepo;
        private readonly ISetupTempTerrTemplateMgmtADURepository _SetupTempTerrTemplateMgmtADURepo;
        private readonly ISetupTempTerrTemplateMgmtValidateRepository _SetupTempTerrTemplateMgmtValidateRepo;
        private readonly ISetupTempTemplateMgmtLayoutItemFlyoffRepository _SetupTempTemplateMgmtLayoutItemFlyoffRepo;
        public BLSetupTempTerrTemplateMgmt(ISetupTempTerrTemplateMgmtListRepository SetupTempTerrTemplateMgmtListRepo, ISetupTempTerrTemplateMgmtDetailRepository SetupTempTerrTemplateMgmtDetailRepo, ISetupTempTerrTemplateMgmtADURepository SetupTempTerrTemplateMgmtADURepo, ISetupTempTerrTemplateMgmtValidateRepository SetupTempTerrTemplateMgmtValidateRepo, ISetupTempTemplateMgmtLayoutItemFlyoffRepository SetupTempTemplateMgmtLayoutItemFlyoffRepo)
        {
            _SetupTempTerrTemplateMgmtListRepo = SetupTempTerrTemplateMgmtListRepo;
            _SetupTempTerrTemplateMgmtDetailRepo = SetupTempTerrTemplateMgmtDetailRepo;
            _SetupTempTerrTemplateMgmtADURepo = SetupTempTerrTemplateMgmtADURepo;
            _SetupTempTerrTemplateMgmtValidateRepo = SetupTempTerrTemplateMgmtValidateRepo;
            _SetupTempTemplateMgmtLayoutItemFlyoffRepo = SetupTempTemplateMgmtLayoutItemFlyoffRepo;
        }

        public List<SetupTempTerrTemplateMgmtEntity> GetRecordList(SetupTempTerrTemplateMgmtEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.WindowFlag == "LayoutItemFlyoff")
            {
                List<SetupTempTerrTemplateMgmtEntity> objData = new List<SetupTempTerrTemplateMgmtEntity>();
                var dsData = _SetupTempTemplateMgmtLayoutItemFlyoffRepo.GetSPDataSet(new { @Pstmt_id = searchContext.StatementId }, true, message);
                if (dsData != null)
                {
                    objData.Add(new SetupTempTerrTemplateMgmtEntity());
                    objData[0].FormatDynamicData = PrepaireGridData(dsData.Entity.Tables[0]);
                }
                return objData;
            }
            else
                return _SetupTempTerrTemplateMgmtListRepo.GetSPData(new { @Pterr_template_id = searchContext.TerritoryTemplateId, @Ptemplate_stmt_id = searchContext.StatementId }, message).EntityList;
        }
        public SetupTempTerrTemplateMgmtEntity GetRecordDetail(SetupTempTerrTemplateMgmtEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupTempTerrTemplateMgmtEntity> ModelData = _SetupTempTerrTemplateMgmtDetailRepo.GetSPData(new { @Ptp_template_chgmgr = searchContext.TemplateChgMgrId }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }
        public void Add(SetupTempTerrTemplateMgmtEntity newEntity, ExceptionMessage message)
        {
            MainViewModel<SetupTempTerrTemplateMgmtEntity> validateData = ValidateNewItemTerr(newEntity, message);
            if (Convert.ToInt32(validateData.SPStatus) != -1)
                _SetupTempTerrTemplateMgmtADURepo.SaveUpdateDeleteSPData(SetParams(newEntity, BusinessUtilities.Add), true, message);

        }
        public SetupTempTerrTemplateMgmtEntity Update(SetupTempTerrTemplateMgmtEntity updateEntity, ExceptionMessage message)
        {
            MainViewModel<SetupTempTerrTemplateMgmtEntity> validateData = ValidateNewItemTerr(updateEntity, message);
            if (Convert.ToInt32(validateData.SPStatus) != -1)
                return _SetupTempTerrTemplateMgmtADURepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
            else
                return validateData.Entity;
        }

        private MainViewModel<SetupTempTerrTemplateMgmtEntity> ValidateNewItemTerr(SetupTempTerrTemplateMgmtEntity entity, ExceptionMessage message)
        {
            MainViewModel<SetupTempTerrTemplateMgmtEntity> valdateData; ;
            valdateData = _SetupTempTerrTemplateMgmtValidateRepo.GetSPData(new
            {
                @Ptemplate_stmt_id = entity.StatementId,
                @Pnew_item_cd = entity.NewItemCode,
                @Pterr_template_id = entity.TerritoryTemplateId,
                @Pnew_terr_cd = entity.NewTerrCode,
                @Pflag = "T"
            }, true, message);
            if (Convert.ToInt32(valdateData.SPStatus) == -1)
                valdateData.Message.LastUserMessage = "New " + (entity.StatementId.GetValueOrDefault() > 0 ? "Item Code" : "Territory Code") + "you entered already exists in template. Please correct it and try again.";
            return valdateData;
        }
        public SetupTempTerrTemplateMgmtEntity Delete(SetupTempTerrTemplateMgmtEntity deleteEntity, ExceptionMessage message)
        {
            return _SetupTempTerrTemplateMgmtADURepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message).Entity;
        }
        private object SetParams(SetupTempTerrTemplateMgmtEntity entity, char action)
        {
            return new
            {
                @Ptemplate_chgmgr_id = entity.TemplateChgMgrId,
                @Pcalled_from = entity.CalledFrom,
                @Pterr_template_id = entity.TerritoryTemplateId,
                @Ptemplate_stmt_id = entity.StatementId,
                @Pchange_desc = entity.ChangeDesc,
                @Pexist_item_cd = entity.ExistItemCode,
                @Pnew_item_cd = entity.NewItemCode,
                @Pincexc_compare_ind = entity.IncExcCompareIndicator,
                @Pincexc_update_ind = entity.IncExcUpdateIndicator,
                @Pminmax_compare_ind = entity.MinMaxCompareIndicator,
                @Pminmax_update_ind = entity.MinMaxUpdateIndicator,
                @Pcell_item_cd = entity.CellItemCode,
                @Pcell_row_nbr = entity.CellRowNumber,
                @Pcell_column_seq_nbr = entity.ColumnSeqNumber,
                @Pcol_incexc_compare_ind = entity.IncExcCompareIndicator,
                @Pcol_incexc_update_ind = entity.IncExcUpdateIndicator,
                @Pmatches_are_excep_ind = entity.MatchesAreExcepIndicator,
                @Pexist_terr_cd = entity.ExistTerrCode,
                @Pnew_terr_cd = entity.NewTerrCode,
                @Paction = action.ToString()
            };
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
                        outputTable.Rows[unique_row][iCol] = ds.Rows[iRow][iCol].ToString().Trim();

                    for (int ctr = 1; ctr <= no_of_cols; ctr++)
                        outputTable.Rows[unique_row][4] = outputTable.Rows[unique_row][4].ToString().Trim() + ds.Rows[iRow + ctr - 1][4].ToString().Trim();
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

    public class BLSetupTempTerrTemplateMgmtTerritory : IBLSetupTempTerrTemplateMgmtTerritory
    {
        private readonly ISetupTempTerrTemplateMgmtTerrListRepository _SetupTempTerrTemplateMgmtTerrListRepo;

        public BLSetupTempTerrTemplateMgmtTerritory(ISetupTempTerrTemplateMgmtTerrListRepository SetupTempTerrTemplateMgmtTerrListRepo)
        {
            _SetupTempTerrTemplateMgmtTerrListRepo = SetupTempTerrTemplateMgmtTerrListRepo;
        }
        public List<TerritoryShortEntity> GetRecordList(TerritoryShortEntity searchContext, ExceptionMessage message)
        {
            return _SetupTempTerrTemplateMgmtTerrListRepo.GetSPData(new { @terr_template_id = searchContext.TerritoryTemplateId, @Pterr_nm = searchContext.ShortName }, message).EntityList;
        }
    }
    #endregion

    #region Stmt Template Wizard Reorder
    public class BLSetupTempStmtTemplateWizardOrder : IBLSetupTempStmtTemplateWizardOrder
    {
        private readonly ISetupTempStmtTempWizardOrderRepository _SetupTempStmtTempWizardOrderRepo;
        private readonly ISetupTempStmtTempWizardOrderResequenceRepository _SetupTempStmtTempWizardOrderResequenceRepo;

        public BLSetupTempStmtTemplateWizardOrder(ISetupTempStmtTempWizardOrderRepository SetupTempStmtTempWizardOrderRepo, ISetupTempStmtTempWizardOrderResequenceRepository SetupTempStmtTempWizardOrderResequenceRepo)
        {
            _SetupTempStmtTempWizardOrderRepo = SetupTempStmtTempWizardOrderRepo;
            _SetupTempStmtTempWizardOrderResequenceRepo = SetupTempStmtTempWizardOrderResequenceRepo;
        }

        public List<SetupTempStmtTemplateWizardOrderEntity> GetRecordList(SetupTempStmtTemplateWizardOrderEntity searchContext, ExceptionMessage message)
        {
            return _SetupTempStmtTempWizardOrderRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId }, true, message).EntityList;
        }

        public SetupTempStmtTemplateWizardOrderEntity Update(SetupTempStmtTemplateWizardOrderEntity updateEntity, ExceptionMessage message)
        {
            return _SetupTempStmtTempWizardOrderResequenceRepo.SaveUpdateDeleteSPData(new { @Pstmt_id = updateEntity.StmtId, @PStr_Seq = updateEntity.StringSequence }, true, message).Entity;
        }
    }
    #endregion

    #region Setup templates List Management Exception Report
    public class BLSetupTempListMgmtExceptionReport : IBLSetupTempListMgmtExceptionReport
    {
        private readonly ISetupTempListMgmtExceptionReportListRepository _SetupTempListMgmtListRepo;
        private readonly ISetupTempListMgmtExceptionReportDetailRepository _SetupTempListMgmtDetailRepo;

        public BLSetupTempListMgmtExceptionReport(ISetupTempListMgmtExceptionReportListRepository SetupTempListMgmtListRepo, ISetupTempListMgmtExceptionReportDetailRepository SetupTempListMgmtDetailRepo)
        {
            _SetupTempListMgmtListRepo = SetupTempListMgmtListRepo;
            _SetupTempListMgmtDetailRepo = SetupTempListMgmtDetailRepo;
        }

        public List<SetupTempListMgmtExceptionReportEntity> GetRecordList(SetupTempListMgmtExceptionReportEntity searchContext, ExceptionMessage message)
        {

            MainViewModel<SetupTempListMgmtExceptionReportEntity> ModelData = _SetupTempListMgmtListRepo.GetSPData(new { @Ptemplate_chgmgr_id = searchContext.TemplateChgMgrId }, message);
            return setEntityListForReport(ModelData.EntityList);
        }

        public SetupTempListMgmtExceptionReportEntity GetRecordDetail(SetupTempListMgmtExceptionReportEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupTempListMgmtExceptionReportEntity> ModelData = _SetupTempListMgmtDetailRepo.GetSPData(new { @Ptp_template_chgmgr = searchContext.TemplateChgMgrDetailId }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public List<SetupTempListMgmtExceptionReportEntity> setEntityListForReport(List<SetupTempListMgmtExceptionReportEntity> entityList)
        {
            var HeaderExclList = from c in entityList
                                 where (c.StatementId.GetValueOrDefault() != 0 && c.ContractId.GetValueOrDefault() == 0 && (c.RepSection == "DTLEXCL"))
                                 group c by c.StatementId into g
                                 select g;
            foreach (var i in HeaderExclList)
            {
                if (i.FirstOrDefault().RepSection == "DTLEXCL")
                    ((SetupTempListMgmtExceptionReportEntity)i.FirstOrDefault()).PrintIncExcHeader = true;
            }

            var HeaderMmaxList = from c in entityList
                                 where (c.StatementId.GetValueOrDefault() != 0 && c.ContractId.GetValueOrDefault() == 0 && (c.RepSection == "DTLMMAX"))
                                 group c by c.StatementId into g
                                 select g;
            foreach (var i in HeaderMmaxList)
            {
                if (i.FirstOrDefault().RepSection == "DTLMMAX")
                    ((SetupTempListMgmtExceptionReportEntity)i.FirstOrDefault()).PrintMinMaxHeader = true;
            }
            var DetailList = from c in entityList
                             where (c.StatementId.GetValueOrDefault() != 0 && c.ContractId.GetValueOrDefault() == 0 && (c.RepSection == "DTLCONT"))
                             group c by c.StatementId into g
                             select g;
            foreach (var i in DetailList)
            {
                if (i.FirstOrDefault().RepSection == "DTLCONT")
                    ((SetupTempListMgmtExceptionReportEntity)i.FirstOrDefault()).PrintDetail = true;
            }

            var ContractExclList = from c in entityList
                                   where (c.StatementId.GetValueOrDefault() == 0 && c.ContractId.GetValueOrDefault() != 0 && (c.RepSection == "DTLEXCL"))
                                   group c by c.StatementId into g
                                   select g;
            foreach (var i in ContractExclList)
            {
                if (i.FirstOrDefault().RepSection == "DTLEXCL")
                    ((SetupTempListMgmtExceptionReportEntity)i.FirstOrDefault()).PrintIncExcHeader = true;
            }

            var ContractMmaxList = from c in entityList
                                   where (c.StatementId.GetValueOrDefault() == 0 && c.ContractId.GetValueOrDefault() != 0 && (c.RepSection == "DTLMMAX"))
                                   group c by c.StatementId into g
                                   select g;
            foreach (var i in ContractMmaxList)
            {
                if (i.FirstOrDefault().RepSection == "DTLMMAX")
                    ((SetupTempListMgmtExceptionReportEntity)i.FirstOrDefault()).PrintMinMaxHeader = true;
            }
            var ContractDetailList = from c in entityList
                                     where (c.StatementId.GetValueOrDefault() == 0 && c.ContractId.GetValueOrDefault() != 0 && (c.RepSection == "DTLCONT"))
                                     group c by c.StatementId into g
                                     select g;
            foreach (var i in ContractDetailList)
            {
                if (i.FirstOrDefault().RepSection == "DTLCONT")
                    ((SetupTempListMgmtExceptionReportEntity)i.FirstOrDefault()).PrintDetail = true;
            }

            var ContractDetailTerrList = from c in entityList
                                     where (c.StatementId.GetValueOrDefault() == 0 && c.ContractId.GetValueOrDefault() != 0 && (c.RepSection == "DTLTERR"))
                                     group c by c.ContractId into g
                                     select g;
            foreach (var i in ContractDetailTerrList)
            {
                if (i.FirstOrDefault().RepSection == "DTLTERR")
                    ((SetupTempListMgmtExceptionReportEntity)i.FirstOrDefault()).PrintDetail = true;
            }

            entityList.ForEach(record =>
            {
                if (record.SelectedIndicator == true)
                    record.SelectedIndicatorString = "Yes";
                else
                    record.SelectedIndicatorString = "No";
                if (record.ExcludeFromCalcIndicator == true)
                    record.ExcludeFromCalcIndicatorString = "Yes";
                else
                    record.ExcludeFromCalcIndicatorString = "No";
                if (record.TotalOnlyIndicator == true)
                    record.ResultsIndicatorString = "Totals";
                else
                    record.ResultsIndicatorString = "Detail";
                if (record.WizardIndicator == true)
                    record.WizardIndicatorString = "Yes";
                else
                    record.WizardIndicatorString = "No";

                if (record.ItemCategory == "NCONSTANT")
                    record.NCONSTANT = record.Column02;
                else if (record.ItemCategory == "SCONSTANT")
                    record.SCONSTANT = record.Column02;
                else if (record.ItemCategory == "DCONSTANT")
                    record.DCONSTANT = record.Column02;
            });
            return entityList;
        }
    }
    #endregion

    #region Temp template List Mgmt
    public class BLSetupTempTemplateListMgmt : IBLSetupTempTemplateListMgmt
    {
        private readonly ISetupTempListMgmtCountRepository _SetupTempListMgmtCountRepo;
        private readonly ISetupTempListMgmtDetailRepository _SetupTempListMgmtDetailRepo;
        private readonly ISetupTempListMgmtListRepository _SetupTempListMgmtListRepo;
        private readonly ISetupTempListMgmtUpdateRepository _SetupTempListMgmtUpdateRepo;
        public BLSetupTempTemplateListMgmt(ISetupTempListMgmtCountRepository SetupTempListMgmtCountRepo, ISetupTempListMgmtDetailRepository SetupTempListMgmtDetailRepo, ISetupTempListMgmtListRepository SetupTempListMgmtListRepo, ISetupTempListMgmtUpdateRepository SetupTempListMgmtUpdateRepo)
        {
            _SetupTempListMgmtCountRepo = SetupTempListMgmtCountRepo;
            _SetupTempListMgmtDetailRepo = SetupTempListMgmtDetailRepo;
            _SetupTempListMgmtListRepo = SetupTempListMgmtListRepo;
            _SetupTempListMgmtUpdateRepo = SetupTempListMgmtUpdateRepo;
        }

        public List<SetupTempTemplateListMgmtEntity> GetRecordList(SetupTempTemplateListMgmtEntity searchContext, ExceptionMessage message)
        {
            return _SetupTempListMgmtListRepo.GetSPData(new
            {
                @Ptemplate_chgmgr_id = searchContext.TemplateChgMgrId,
                @Pshow_exceptions_only = searchContext.ShowExceptionsOnly
            }, true, message).EntityList;
        }

        public SetupTempTemplateListMgmtEntity GetRecordDetail(SetupTempTemplateListMgmtEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupTempTemplateListMgmtEntity> ModelData = _SetupTempListMgmtDetailRepo.GetSPData(new { @Ptp_template_chgmgr = searchContext.TemplateChgMgrId }, true, message);
            if (ModelData.EntityList != null)
            {
                MainViewModel<SetupTempTemplateListMgmtEntity> ModelDataCount = _SetupTempListMgmtCountRepo.GetSPData(new { @Ptemplate_chgmgr_id = searchContext.TemplateChgMgrId }, false, message, true);
                if (ModelDataCount.EntityList != null)
                {
                    ModelData.EntityList.FirstOrDefault().TotalRecCount = ModelDataCount.EntityList.FirstOrDefault().TotalRecCount;
                }
            }
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public SetupTempTemplateListMgmtEntity Update(SetupTempTemplateListMgmtEntity updateEntity, ExceptionMessage message)
        {
            return _SetupTempListMgmtUpdateRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(SetupTempTemplateListMgmtEntity entity, char action)
        {
            string[] strarray = new string[20];
            string[] strlst = BusinessUtilities.SplitString(entity.NewItemCode, 7500, strarray.Length, "|");
            return new
            {
                @Ptemplate_chgmgr_id = entity.TemplateChgMgrId,
                @Pid_str1 = strlst[0].Length > 0 ? strlst[0].ToString() : null,
                @Pid_str2 = strlst[1].Length > 0 ? strlst[1].ToString() : null,
                @Pid_str3 = strlst[2].Length > 0 ? strlst[2].ToString() : null,
                @Pid_str4 = strlst[3].Length > 0 ? strlst[3].ToString() : null,
                @Pid_str5 = strlst[4].Length > 0 ? strlst[4].ToString() : null,
                @Pid_str6 = strlst[5].Length > 0 ? strlst[5].ToString() : null,
                @Pid_str7 = strlst[6].Length > 0 ? strlst[6].ToString() : null,
                @Pid_str8 = strlst[7].Length > 0 ? strlst[7].ToString() : null,
                @Pid_str9 = strlst[8].Length > 0 ? strlst[8].ToString() : null,
                @Pid_str10 = strlst[9].Length > 0 ? strlst[9].ToString() : null,
                @Pid_str11 = strlst[10].Length > 0 ? strlst[10].ToString() : null,
                @Pid_str12 = strlst[11].Length > 0 ? strlst[11].ToString() : null,
                @Pid_str13 = strlst[12].Length > 0 ? strlst[12].ToString() : null,
                @Pid_str14 = strlst[13].Length > 0 ? strlst[13].ToString() : null,
                @Pid_str15 = strlst[14].Length > 0 ? strlst[14].ToString() : null,
                @Pid_str16 = strlst[15].Length > 0 ? strlst[15].ToString() : null,
                @Pid_str17 = strlst[16].Length > 0 ? strlst[16].ToString() : null,
                @Pid_str18 = strlst[17].Length > 0 ? strlst[17].ToString() : null,
                @Pid_str19 = strlst[18].Length > 0 ? strlst[18].ToString() : null,
                @Pid_str20 = strlst[19].Length > 0 ? strlst[19].ToString() : null,
                @Pmode = entity.ProcMode,
                @Pcontract_stmt_ind = entity.ContractStmtInd
            };
        }
    }
    #endregion

    #region Setup Temp Fee Item
    public class BLSetupTempFeeItem : IBLSetupTempFeeItem
    {
        private readonly ISetupTempFeeItemRepository _SetupTempFeeItemRepository;
        private readonly ISetupTempFeeItemDetailRepository _SetupTempFeeItemDetailRepository;
        private readonly ISetupTempFeeItemAUDRepository _SetupTempFeeItemAUDRepository;

        public BLSetupTempFeeItem(ISetupTempFeeItemRepository SetupTempFeeItemRepository, ISetupTempFeeItemDetailRepository SetupTempFeeItemDetailRepository, ISetupTempFeeItemAUDRepository SetupTempFeeItemAUDRepository)
        {
            _SetupTempFeeItemRepository = SetupTempFeeItemRepository;
            _SetupTempFeeItemDetailRepository = SetupTempFeeItemDetailRepository;
            _SetupTempFeeItemAUDRepository = SetupTempFeeItemAUDRepository;
        }

        public List<SetupTempFeeItemGridModel> GetRecordList(SetupTempFeeItemEntity searchContext, ExceptionMessage message)
        {
            return _SetupTempFeeItemRepository.GetSPData(new { @PFee_template_id = searchContext.FeeTemplateId }, true, message).EntityList;
        }

        public SetupTempFeeItemEntity GetRecordDetail(SetupTempFeeItemEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupTempFeeItemEntity> ModelData = _SetupTempFeeItemDetailRepository.GetSPData(new { @PFee_template_id = searchContext.FeeTemplateId, @PFee_id = searchContext.FeeId }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SetupTempFeeItemEntity newEntity, ExceptionMessage message)
        {
            _SetupTempFeeItemAUDRepository.SaveUpdateDeleteSPData(SetParams(newEntity, BusinessUtilities.Add), true, message);
        }

        public SetupTempFeeItemEntity Update(SetupTempFeeItemEntity updateEntity, ExceptionMessage message)
        {
            return _SetupTempFeeItemAUDRepository.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        public void Delete(SetupTempFeeItemEntity deleteEntity, ExceptionMessage message)
        {
            _SetupTempFeeItemAUDRepository.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message);
        }

        private object SetParams(SetupTempFeeItemEntity entity, char action)
        {
            return new
            {
                @Pitem_cd = entity.ItemCode,
                @PStmtFeeItemCd = entity.StmtItemCode,
                @Pitem_desc = entity.ItemDesc,
                @PTerr_cd = entity.TerrCode,
                @PMfm_cd = entity.MfmCode,
                @Pr2m_group_cd = entity.R2mGroupCode,
                @PFee_pct = entity.FeePercent,
                @PFee_numerator = entity.FeeNumerator,
                @PFee_denominator = entity.FeeDenominator,
                @PFee_template_id = entity.FeeTemplateId,
                @PFee_id = entity.FeeId,
                @Pterr_template_id = entity.TerrTemplateId,
                @Pfee_end_day_id = entity.PeriodEndDate,
                @PAction = action
            };
        }
    }
    #endregion
}