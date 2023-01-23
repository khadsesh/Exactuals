using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;

namespace BusinessLayer.Residuals.BLClasses
{
    public class BLSetupProductTalentList : IBLSetupProductTalentList
    {
        private readonly IBLAutocomplete _BLAutocomplete;
        private readonly ISetupProductTalentListRepository _SetupProductTalentListRepo;
        private readonly ISetupProductTalentWorkingTableRepository _SetupProductTalentWorkingTableRepo;
        private readonly ISetupTalentDetailAUDRepository _SetupTalentDetailAUDRepo;
        private readonly ISetupProductTalentPayeeDetailRepository _SetupProductTalentPayeeDetailRepo;
        private readonly ISetupProductTalentFieldDisplayRepository _SetupProductTalentFieldDisplayRepo;
        private readonly ISetupProductTalentWorkingTableUpdateRepository _SetupProductTalentWorkingTableUpdateRepo;
        private readonly ISetupProductTalentWorkingTableDeleteRepository _SetupProductTalentWorkingTableDeleteRepo;
        private readonly ISetupProductTalentContractListRepository _SetupProductTalentContractListRepo;
        private readonly ISetupTalentCompleteDateRepository _SetupTalentCompleteDateRepo;
        private readonly ISetupTalentDetailAutoCalcRepository _SetupTalentDetailAutoCalcRepo;
        private readonly ISetupTalentDetailGetWGARepository _SetupTalentDetailGetWGARepo;
        private readonly ISetupTalentDetailUpdateWGARepository _SetupTalentDetailUpdateWGARepo;

        public BLSetupProductTalentList(IBLAutocomplete BLAutoComplete,
            ISetupProductTalentListRepository SetupProductTalentListRepo,
            ISetupProductTalentWorkingTableRepository SetupProductTalentWorkingTableRepo,
            ISetupTalentDetailAUDRepository SetupTalentDetailAUDRepo,
            ISetupProductTalentPayeeDetailRepository SetupProductTalentPayeeDetailRepo,
            ISetupProductTalentFieldDisplayRepository SetupProductTalentFieldDisplayRepo,
            ISetupProductTalentWorkingTableUpdateRepository SetupProductTalentWorkingTableUpdateRepo,
            ISetupProductTalentWorkingTableDeleteRepository SetupProductTalentWorkingTableDeleteRepo,
            ISetupProductTalentContractListRepository SetupProductTalentContractListRepo,
            ISetupTalentCompleteDateRepository SetupTalentCompleteDateRepo,
            ISetupTalentDetailAutoCalcRepository SetupTalentDetailAutoCalcRepo,
            ISetupTalentDetailGetWGARepository SetupTalentDetailGetWGARepo,
            ISetupTalentDetailUpdateWGARepository SetupTalentDetailUpdateWGARepo)
        {
            _BLAutocomplete = BLAutoComplete;
            _SetupProductTalentListRepo = SetupProductTalentListRepo;
            _SetupProductTalentWorkingTableRepo = SetupProductTalentWorkingTableRepo;
            _SetupTalentDetailAUDRepo = SetupTalentDetailAUDRepo;
            _SetupProductTalentPayeeDetailRepo = SetupProductTalentPayeeDetailRepo;
            _SetupProductTalentFieldDisplayRepo = SetupProductTalentFieldDisplayRepo;
            _SetupProductTalentWorkingTableUpdateRepo = SetupProductTalentWorkingTableUpdateRepo;
            _SetupProductTalentWorkingTableDeleteRepo = SetupProductTalentWorkingTableDeleteRepo;
            _SetupProductTalentContractListRepo = SetupProductTalentContractListRepo;
            _SetupTalentCompleteDateRepo = SetupTalentCompleteDateRepo;
            _SetupTalentDetailAutoCalcRepo = SetupTalentDetailAutoCalcRepo;
            _SetupTalentDetailGetWGARepo = SetupTalentDetailGetWGARepo;
            _SetupTalentDetailUpdateWGARepo = SetupTalentDetailUpdateWGARepo;
        }

        public List<SetupProductTalentEntity> GetRecordList(SetupProductTalentModelEntity searchContext, ExceptionMessage message)
        {
            List<SetupProductTalentEntity> gridResult = null;
            if (searchContext.Mode == "Edit")
            {
                gridResult = _SetupProductTalentListRepo.GetSPData(new { @product_id = searchContext.ProductId }, false, message).EntityList;
                setGridData(gridResult, message);
            }
            else if (searchContext.Mode == "Add")
            {
                gridResult = _SetupProductTalentWorkingTableRepo.GetSPData(new { @product_id = searchContext.ProductId }, false, message).EntityList;
                if (gridResult.Count == 0 && searchContext.ActionType != "DeleteRecords" && searchContext.ActionType != "SaveRecords")
                    gridResult.Add(new SetupProductTalentEntity());
                if (searchContext.ActionType == "AddNewRow")
                {
                    for (int i = 0; i < searchContext.RowCount; i++)
                        gridResult.Add(new SetupProductTalentEntity());
                }
                setGridData(gridResult, message);
            }
            return gridResult;
        }

        private void setGridData(List<SetupProductTalentEntity> gridResult, ExceptionMessage message)
        {
            if (gridResult != null)
            {
                AutoCompleteItem autocompleteParameter = new AutoCompleteItem();
                AutoCompleteItem selectedItem = null;
                foreach (int? contractVersionId in gridResult.Select(x => x.ContractVersionId).Distinct().ToList())
                {
                    autocompleteParameter.ItemValue = contractVersionId;
                    List<AutoCompleteItem> jobCategoryResult = _BLAutocomplete.GetTalentJobCategoryList(autocompleteParameter, message);
                    if (jobCategoryResult.Count == 0)
                        jobCategoryResult.Insert(0, new AutoCompleteItem { ItemValue = null, ItemData = "Job Category Not Found" });
                    gridResult.Where(item => item.ContractVersionId == contractVersionId).ToList().ForEach(o =>
                    {
                        selectedItem = jobCategoryResult.Find(x => x.ItemValue == o.JobCategoryCode);
                        o.JobCategoryList = jobCategoryResult;
                        if (selectedItem != null)
                        {
                            o.SelectedJobCategoryData = selectedItem.ItemData;
                            o.JobCategoryCode = selectedItem.ItemValue;
                        }
                    });
                }
                foreach (SetupProductTalentEntity obj in gridResult.Where(x => x.ContractDate != null).ToList())
                {
                    autocompleteParameter.ItemValue = obj.ContractVersionId;
                    autocompleteParameter.ItemData = obj.ContractDate;
                    List<AutoCompleteItem> contractVersionResult = _BLAutocomplete.GetTalentContractVersionList(autocompleteParameter, message);
                    obj.OverrideContractVersionList = contractVersionResult;
                    obj.OverrideContractVersionList.Insert(0, new AutoCompleteItem { ItemValue = null, ItemData = "No Override " + '(' + contractVersionResult.Count + " Options(s)" + ')' });
                    selectedItem = obj.OverrideContractVersionList.Find(x => x.ItemValue == obj.OverrideContractVersionId);
                    if (selectedItem != null)
                    {
                        obj.SelectedOverrideContractVersionData = selectedItem.ItemData;
                        obj.OverrideContractVersionId = selectedItem.ItemValue;
                    }
                }
                foreach (SetupProductTalentEntity obj in gridResult.Where(x => x.ContractDate == null).ToList())
                {
                    obj.OverrideContractVersionList = new List<AutoCompleteItem>();
                    obj.OverrideContractVersionList.Add(new AutoCompleteItem { ItemValue = null, ItemData = "No Override (0 Options(s))" });
                    obj.SelectedOverrideContractVersionData = obj.OverrideContractVersionList[0].ItemData;
                    obj.OverrideContractVersionId = obj.OverrideContractVersionList[0].ItemValue;
                }
            }
        }

        public SetupProductTalentModelEntity GetRecordDetail(SetupProductTalentModelEntity searchContext, ExceptionMessage message)
        {
            SetupProductTalentModelEntity ModelData = new SetupProductTalentModelEntity();
            switch (searchContext.ActionType)
            {
                case "PayeeDetail":
                    MainViewModel<SetupProductTalentPayeeDetailEntity> SetupProductTalentPayeeDetailEntity = _SetupProductTalentPayeeDetailRepo.GetSPData(new { @empl_id = searchContext.EmployeeId }, message);
                    ModelData.SetupProductTalentPayeeDetail = SetupProductTalentPayeeDetailEntity.EntityList != null ? SetupProductTalentPayeeDetailEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "FieldDisplay":
                    MainViewModel<SetupProductTaletFieldDisplayEntity> SetupProductTaletFieldDisplayEntity = _SetupProductTalentFieldDisplayRepo.GetSPData(new { @Pproduct_type = searchContext.ProductType, @Pproduct_id = searchContext.ProductId }, message);
                    ModelData.SetupProductTalentFieldDisplay = SetupProductTaletFieldDisplayEntity.EntityList;
                    break;
                case "ContractList":
                    MainViewModel<SetupProductTalentContractListEntity> SetupProductTaletContractListEntity = _SetupProductTalentContractListRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId, @Pmode = "show_all_contracts" }, false, message);
                    ModelData.SetupProductTalentContractList = SetupProductTaletContractListEntity.EntityList;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public SetupProductTalentModelEntity AddUpdateDelete(SetupProductTalentModelEntity entity, ExceptionMessage message)
        {
            SetupProductTalentModelEntity ModelData = new SetupProductTalentModelEntity();
            switch (entity.ActionType)
            {
                case "SaveRecords":
                    message.OutParam = new { Result = SaveRecords(entity, message), entity.Mode };
                    break;
                case "DeleteRecords":
                    message.OutParam = new { Result = DeleteRecords(entity, message), entity.Mode };
                    break;
                case "AddNewRow":
                    message.OutParam = AddNewRow(entity, message);
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public List<SetupProductTalentEntity> SaveRecords(SetupProductTalentModelEntity updateEntity, ExceptionMessage message)
        {
            List<SetupProductTalentEntity> tempTable = new List<SetupProductTalentEntity>();
            Dictionary<int, StringBuilder> errorList = new Dictionary<int, StringBuilder>();
            const string WGATeamFlagError = "WGA Team flags are out of balance";
            ExceptionMessage exceptionMessage;
            StringBuilder errorMsg;
            foreach (SetupProductTalentEntity obj in updateEntity.SetupProductTalentList)
            {
                obj.ProductId = updateEntity.ProductId;
                errorMsg = new StringBuilder();
                var guildStatus = _SetupTalentCompleteDateRepo.GetSPData(new { @Pproduct_id = updateEntity.ProductId, @Pcontract_version_id = obj.ContractVersionId }, message).EntityList.FirstOrDefault();
                if (guildStatus == null || (guildStatus != null && guildStatus.SetupCompleteDate == null))
                {
                    if (obj.GuildStakeholderRoleId == null)
                        errorMsg.Append("Please enter Guild. ");
                    if (obj.TalentSSN == null)
                        errorMsg.Append("Please enter Talent SSN. ");
                    if (obj.TalentStakeholderRoleId == null)
                        errorMsg.Append("Please enter Talent Stk Role Id. ");
                    if (obj.PayeeStakeholderRoleId == null)
                        errorMsg.Append("Selected Payee is not assigned to a Primary Payee Role. ");
                    if (obj.ContractDate != null)
                    {
                        if (obj.OverrideContractVersionId == null)
                            errorMsg.Append("Override contract version is not selected. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.JobCategoryCode == 'M')
                    {
                        if (obj.JobCategoryCode == null)
                            errorMsg.Append("Please select Job Category Code. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.DaysWorked == 'M')
                    {
                        if (obj.DaysWorked == null)
                            errorMsg.Append("Please enter Days Worked. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.DaysWorked != 'N')
                    {
                        if (obj.DaysWorked != null)
                        {
                            if (obj.SelectedGuildData == "AFTRA")
                                if (!(obj.DaysWorked >= 0.00 && obj.DaysWorked <= 999.99))
                                    errorMsg.Append("Days Worked should range only between 0.00 and 999.99. ");
                                else
                                if (!(obj.DaysWorked > 0.00 && obj.DaysWorked <= 999.99))
                                    errorMsg.Append("Days Worked should range only between 0.01 and 999.99. ");
                        }
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.InitCompAmount == 'M')
                    {
                        if (obj.InitCompAmount == null)
                            errorMsg.Append("Please enter Initial Comp. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.InitCompAmount != 'N')
                        rangeValidation(obj.InitCompAmount, -999999999999.99, 999999999999.99, "Initial Comp", errorMsg);

                    if (obj.FieldDisplay != null && obj.FieldDisplay.PtBaseAmount == 'M')
                    {
                        if (obj.PtBaseAmount == null)
                            errorMsg.Append("Please enter Prime Time. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.PtBaseAmount != 'N')
                        rangeValidation(obj.PtBaseAmount, -999999999999.99, 999999999999.99, "Prime Time", errorMsg);

                    if (obj.FieldDisplay != null && obj.FieldDisplay.HBSVODMinAmount == 'M')
                    {
                        if (obj.HBSVODMinAmount == null)
                            errorMsg.Append("Please enter HBSVOD Min. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.HBSVODMinAmount != 'N')
                        rangeValidation(obj.HBSVODMinAmount, -999999999999.99, 999999999999.99, "HBSVOD Min", errorMsg);

                    if (obj.FieldDisplay != null && obj.FieldDisplay.PayTaxCode == "M")
                    {
                        if (obj.PayTaxCode == null)
                            errorMsg.Append("Taxing Location should not be blank. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.CityCode == "M")
                    {
                        if (obj.CityCode == null)
                            errorMsg.Append("Please enter City Code. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.SuppPenCeilingAmount == 'M')
                    {
                        if (obj.SuppPenCeilingAmount == null)
                            errorMsg.Append("Please enter Supplemental. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.SuppPenCeilingAmount != 'N')
                        rangeValidation(obj.SuppPenCeilingAmount, 0.00, 999999999999.99, "Supplemental", errorMsg);
                    if (obj.FieldDisplay != null && obj.FieldDisplay.OtherPenCeilingAmount == 'M')
                    {
                        if (obj.OtherPenCeilingAmount == null)
                            errorMsg.Append("Please enter Supplemental. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.OtherPenCeilingAmount != 'N')
                        rangeValidation(obj.OtherPenCeilingAmount, 0.00, 999999999999.99, "Other Mkts", errorMsg);
                    if (obj.SelectedGuildData.ToUpper() == "WGA")
                    {
                        if (obj.WgaTeamFlag == null)
                            errorMsg.Append("WGA Team Flag not selected. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.RecoupAmount == 'M')
                    {
                        if (obj.RecoupAmount == null)
                            errorMsg.Append("Please enter Recoup Amt. ");
                    }
                    if (obj.FieldDisplay != null && obj.FieldDisplay.RecoupAmount != 'N')
                        rangeValidation(obj.RecoupAmount, -999999999999.99, 999999999999.99, "Recoup Amt", errorMsg);
                    tempTable.Add(obj);
                    if (!(errorMsg.Length > 0))
                    {
                        if (obj.FieldDisplay != null && obj.FieldDisplay.PtBaseAmount == 'S')
                            obj.PtBaseAmount = null;
                        if (obj.FieldDisplay != null && obj.FieldDisplay.HBSVODMinAmount == 'S')
                            obj.HBSVODMinAmount = null;
                        obj.ApplicationMinAmount = null;
                        obj.FFREMinAmount = null;
                        obj.Units = null;
                        obj.PickupTimeSalaryUnits = null;
                        obj.BaseUnits = null;
                        obj.StreamingMin = null;
                        SetupTalentDetailEntity SetupTalentDetailAutoCalcEntity = _SetupTalentDetailAutoCalcRepo.GetSPData(new
                        {
                            @Pproduct_id = updateEntity.ProductId,
                            @Pguild_stk_role_id = obj.GuildStakeholderRoleId,
                            @Pcontract_version_id = obj.ContractVersionId,
                            @Ptalent_mfm_id = obj.TalentMadeForMarketId,
                            @Ptalent_stk_role_id = obj.TalentStakeholderRoleId,
                            @Pcontract_dt = obj.ContractDate,
                            @Poverride_contract_version_id = obj.OverrideContractVersionId,
                            @Pinit_comp_amt = obj.InitCompAmount,
                            @Ptalent_role_id = obj.JobCategoryCode,
                            @Pdays_worked = obj.DaysWorked,
                            @pcall_mode = BusinessUtilities.TalentDetailCallMode,
                            @Pwga_team_flag = obj.WgaTeamFlag,
                            @Psuppl_pension_ceiling_override = obj.SuppPenCeilingAmount,
                            @Pother_pension_ceiling_override = obj.OtherPenCeilingAmount,
                            @Phbsvod_min_amt = obj.HBSVODMinAmount
                        }, message).EntityList.FirstOrDefault();

                        if (SetupTalentDetailAutoCalcEntity != null)
                        {
                            if (SetupTalentDetailAutoCalcEntity.PtBaseAmount != null)
                            {
                                if (obj.FieldDisplay != null && obj.FieldDisplay.PtBaseAmount == 'S')
                                    obj.PtBaseAmount = SetupTalentDetailAutoCalcEntity.PtBaseAmount;
                            }
                            if (SetupTalentDetailAutoCalcEntity.ApplicationMinAmount != null)
                                obj.ApplicationMinAmount = SetupTalentDetailAutoCalcEntity.ApplicationMinAmount;
                            if (SetupTalentDetailAutoCalcEntity.FFREMinAmount != null)
                                obj.FFREMinAmount = SetupTalentDetailAutoCalcEntity.FFREMinAmount;
                            if (SetupTalentDetailAutoCalcEntity.Units != null)
                                obj.Units = SetupTalentDetailAutoCalcEntity.Units;
                            if (SetupTalentDetailAutoCalcEntity.PickupTimeSalaryUnits != null)
                                obj.PickupTimeSalaryUnits = SetupTalentDetailAutoCalcEntity.PickupTimeSalaryUnits;
                            if (SetupTalentDetailAutoCalcEntity.BaseUnits != null)
                                obj.BaseUnits = SetupTalentDetailAutoCalcEntity.BaseUnits;
                            if (SetupTalentDetailAutoCalcEntity.SuppPenCeilingAmount != null)
                                obj.SuppPenCeilingAmount = SetupTalentDetailAutoCalcEntity.SuppPenCeilingAmount;
                            if (SetupTalentDetailAutoCalcEntity.OtherPenCeilingAmount != null)
                                obj.OtherPenCeilingAmount = SetupTalentDetailAutoCalcEntity.OtherPenCeilingAmount;
                            if (SetupTalentDetailAutoCalcEntity.StreamingMin != null)
                                obj.StreamingMin = SetupTalentDetailAutoCalcEntity.StreamingMin;
                            if (SetupTalentDetailAutoCalcEntity.HBSVODMinAmount != null)
                                if (obj.FieldDisplay != null && obj.FieldDisplay.HBSVODMinAmount == 'S')
                                    obj.HBSVODMinAmount = SetupTalentDetailAutoCalcEntity.HBSVODMinAmount;
                        }
                        else
                        {
                            obj.Units = null;
                            obj.PickupTimeSalaryUnits = null;
                            obj.BaseUnits = null;
                            if (obj.FieldDisplay != null && obj.FieldDisplay.PtBaseAmount == 'S')
                                obj.PtBaseAmount = null;
                            if (obj.FieldDisplay != null && obj.FieldDisplay.HBSVODMinAmount == 'S')
                                obj.HBSVODMinAmount = null;
                            obj.ApplicationMinAmount = null;
                            obj.FFREMinAmount = null;
                            obj.SuppPenCeilingAmount = null;
                            obj.OtherPenCeilingAmount = null;
                            obj.StreamingMin = null;
                        }
                        obj.SystemPtBaseAmount = obj.PtBaseAmount;
                        obj.SystemHBSVODMinAmount = obj.HBSVODMinAmount;
                        obj.SystemApplicationMinAmount = obj.ApplicationMinAmount;
                        obj.SystemFFREMinAmount = obj.FFREMinAmount;
                        obj.SystemUnits = obj.Units;
                        obj.SystemPickupTimeSalaryUnits = obj.PickupTimeSalaryUnits;
                        obj.SystemSuppPenCeilingAmount = obj.SuppPenCeilingAmount;
                        obj.SystemOtherPenCeilingAmount = obj.OtherPenCeilingAmount;
                        exceptionMessage = new ExceptionMessage();
                        exceptionMessage.UserIdentity = message.UserIdentity;
                        try
                        {
                            _SetupTalentDetailAUDRepo.GetSPData(SetSaveUpdateParams(obj, updateEntity.Mode == "Edit" ? BusinessUtilities.Edit : BusinessUtilities.Add), new { @PNewTalId = updateEntity.NewTalentId }, exceptionMessage);
                            MergeErrors(errorMsg, exceptionMessage);
                        }
                        catch
                        {
                            MergeErrors(errorMsg, exceptionMessage);
                        }
                    }
                    if (obj.GuildStakeholderRoleId == 1028)
                    {
                        exceptionMessage = new ExceptionMessage();
                        exceptionMessage.UserIdentity = message.UserIdentity;
                        try
                        {
                            _SetupTalentDetailGetWGARepo.GetSPDataSet(new { @Pproduct_id = updateEntity.ProductId }, false, exceptionMessage);
                            if (updateEntity.Mode == "Edit")
                                MergeErrors(errorMsg, exceptionMessage);
                        }
                        catch
                        {
                            if (updateEntity.Mode == "Edit")
                                MergeErrors(errorMsg, exceptionMessage);
                        }
                        exceptionMessage = new ExceptionMessage();
                        exceptionMessage.UserIdentity = message.UserIdentity;
                        try
                        {
                            _SetupTalentDetailUpdateWGARepo.GetSPData(new { @PProduct_id = updateEntity.ProductId }, true, exceptionMessage);
                            MergeErrors(errorMsg, exceptionMessage);
                        }
                        catch
                        {
                            if (updateEntity.Mode == "Edit")
                                MergeErrors(errorMsg, exceptionMessage);
                        }
                    }
                    errorList.Add(obj.MyIndex, errorMsg);
                    tempTable = tempTable.Select(r => { if (errorList[r.MyIndex] != null) { r.Error = errorList[r.MyIndex].ToString(); } return r; }).ToList();
                }
            }
            if (updateEntity.Mode == "Edit")
            {
                foreach (SetupProductTalentEntity talent in tempTable)
                {
                    if (talent.GuildStakeholderRoleId == 1028)
                    {
                        if (talent.Error.ToString().ToLower() == WGATeamFlagError.ToLower())
                        {
                            talent.Error = string.Empty;
                            exceptionMessage = new ExceptionMessage();
                            exceptionMessage.UserIdentity = message.UserIdentity;
                            try
                            {
                                _SetupTalentDetailGetWGARepo.GetSPDataSet(new { @Pproduct_id = updateEntity.ProductId }, false, exceptionMessage);
                                talent.Error = exceptionMessage.UserMessages.Count > 1 ? exceptionMessage.UserMessages[0] : talent.Error;
                            }
                            catch
                            {
                                talent.Error = exceptionMessage.UserMessages.Count > 1 ? exceptionMessage.UserMessages[0] : talent.Error;
                            }
                            exceptionMessage = new ExceptionMessage();
                            exceptionMessage.UserIdentity = message.UserIdentity;
                            try
                            {
                                _SetupTalentDetailUpdateWGARepo.GetSPData(new { @PProduct_id = updateEntity.ProductId }, true, exceptionMessage);
                                talent.Error = exceptionMessage.UserMessages.Count > 1 ? exceptionMessage.UserMessages[0] : talent.Error;
                            }
                            catch
                            {
                                talent.Error = exceptionMessage.UserMessages.Count > 1 ? exceptionMessage.UserMessages[0] : talent.Error;
                            }
                        }
                    }
                }
            }
            for (int i = tempTable.Count - 1; i >= 0; i--)
            {
                if ((tempTable[i].Error == null || tempTable[i].Error.ToString() == ""))
                {
                    if (updateEntity.Mode == "Add")
                    {
                        long productTalentListId = 0;
                        if ((tempTable[i].ProductTalentListId != null || tempTable[i].ProductTalentListId.ToString() != ""))
                            productTalentListId = Convert.ToInt64(tempTable[i].ProductTalentListId.ToString());
                        _SetupProductTalentWorkingTableDeleteRepo.SaveUpdateDeleteSPData(new { @product_id = updateEntity.ProductId, @product_talent_list_id = productTalentListId }, false, message);
                    }
                    tempTable.Remove(tempTable[i]);
                }
            }
            if (updateEntity.Mode == "Add" && tempTable.Count > 0)
            {
                SetupProductTalentModelEntity ModelData = new SetupProductTalentModelEntity();
                ModelData.ProductId = updateEntity.ProductId;
                ModelData.SetupProductTalentList = tempTable;
                _SetupProductTalentWorkingTableUpdateRepo.SaveUpdateDeleteSPData(SetStructuredParameter(ModelData), false, SPParamType.Structured, message);
            }
            if (tempTable.Count > 0)
            {
                if (updateEntity.Mode == "Edit")
                {
                    List<SetupProductTalentEntity> talentList = GetRecordList(updateEntity, message);
                    if (talentList.Count > 0)
                    {
                        foreach (SetupProductTalentEntity item in tempTable)
                        {
                            if (item.Error.ToLower() == WGATeamFlagError.ToLower())
                                talentList = talentList.Select(r => { if (r.TalentMadeForMarketId == item.TalentMadeForMarketId) { r.Error = item.Error; } return r; }).ToList();
                            else
                                talentList = talentList.Select(r => { if (r.TalentMadeForMarketId == item.TalentMadeForMarketId) { r = item; } return r; }).ToList();
                        }
                    }
                    else
                        talentList = tempTable;
                    return sortGridForError(talentList);
                }
                else
                {
                    if (tempTable.Count == 1)
                    {
                        if (tempTable[0].ProductTalentListId == 0 || tempTable[0].ProductTalentListId == null)
                        {
                            List<SetupProductTalentEntity> talentListWorkingTable = GetRecordList(updateEntity, message);
                            if (talentListWorkingTable != null && talentListWorkingTable.Count == 1)
                                tempTable[0].ProductTalentListId = talentListWorkingTable[0].ProductTalentListId;
                        }
                    }
                    return sortGridForError(tempTable);
                }
            }
            else
            {
                updateEntity.Mode = "Edit";
                return GetRecordList(updateEntity, message);
            }
        }

        public List<SetupProductTalentEntity> DeleteRecords(SetupProductTalentModelEntity deleteEntity, ExceptionMessage message)
        {
            List<SetupProductTalentEntity> errorList = new List<SetupProductTalentEntity>();
            ExceptionMessage exceptionMessage;
            if (deleteEntity.Mode == "Edit")
            {
                foreach (SetupProductTalentEntity item in deleteEntity.SetupProductTalentList)
                {
                    item.ProductId = deleteEntity.ProductId;
                    StringBuilder errorMsg = new StringBuilder();
                    if (item.TalentMadeForMarketId == null)
                        throw new Exception("talent_mfm_id is null");
                    if (_SetupTalentCompleteDateRepo.GetSPData(new { @Pproduct_id = deleteEntity.ProductId, @Pcontract_version_id = item.ContractVersionId }, message).EntityList.FirstOrDefault().SetupCompleteDate != null)
                    {
                        throw new Exception("Can't delete. Guild has been marked as complete");
                    }
                    _SetupTalentDetailAUDRepo.GetSPData(SetSaveUpdateParams(item, BusinessUtilities.Delete), new { @PNewTalId = deleteEntity.NewTalentId }, message);
                    if (item.GuildStakeholderRoleId == 1028)
                    {
                        exceptionMessage = new ExceptionMessage();
                        exceptionMessage.UserIdentity = message.UserIdentity;
                        try
                        {
                            _SetupTalentDetailGetWGARepo.GetSPDataSet(new { @Pproduct_id = deleteEntity.ProductId }, false, exceptionMessage);
                            MergeErrors(errorMsg, exceptionMessage);
                        }
                        catch
                        {
                            MergeErrors(errorMsg, exceptionMessage);
                        }
                        exceptionMessage = new ExceptionMessage();
                        exceptionMessage.UserIdentity = message.UserIdentity;
                        try
                        {
                            _SetupTalentDetailUpdateWGARepo.GetSPData(new { @PProduct_id = deleteEntity.ProductId }, true, exceptionMessage);
                            MergeErrors(errorMsg, exceptionMessage);
                        }
                        catch
                        {
                            MergeErrors(errorMsg, exceptionMessage);
                        }
                    }
                    if (errorMsg.ToString().Length > 0)
                    {
                        item.Error = errorMsg.ToString();
                        errorList.Add(item);
                    }
                }
                if (errorList.Count > 0)
                {
                    List<SetupProductTalentEntity> talentList = GetRecordList(deleteEntity, message);
                    if (talentList.Count > 0)
                    {
                        foreach (SetupProductTalentEntity record in errorList)
                            talentList = talentList.Select(r => { if (r.TalentMadeForMarketId == record.TalentMadeForMarketId) { r.Error = record.Error; } return r; }).ToList();
                        return sortGridForError(talentList);
                    }
                }
                else
                    return GetRecordList(deleteEntity, message);
            }
            else
            {
                foreach (SetupProductTalentEntity item in deleteEntity.SetupProductTalentList)
                {
                    StringBuilder errorMsg = new StringBuilder();
                    if (item.ProductTalentListId != null)
                    {
                        exceptionMessage = new ExceptionMessage();
                        exceptionMessage.UserIdentity = message.UserIdentity;
                        try
                        {
                            _SetupProductTalentWorkingTableDeleteRepo.SaveUpdateDeleteSPData(new { @product_id = deleteEntity.ProductId, @product_talent_list_id = item.ProductTalentListId }, false, exceptionMessage);
                            MergeErrors(errorMsg, exceptionMessage);
                        }
                        catch
                        {
                            MergeErrors(errorMsg, exceptionMessage);
                        }
                    }
                    if (errorMsg.ToString().Length > 0)
                    {
                        item.Error = errorMsg.ToString();
                        errorList.Add(item);
                    }
                }
            }
            if (errorList.Count > 0)
            {
                SetupProductTalentModelEntity ModelData = new SetupProductTalentModelEntity();
                ModelData.ProductId = deleteEntity.ProductId;
                ModelData.SetupProductTalentList = errorList;
                _SetupProductTalentWorkingTableUpdateRepo.SaveUpdateDeleteSPData(SetStructuredParameter(ModelData), false, SPParamType.Structured, message);
            }
            List<SetupProductTalentEntity> talentWorkingTableList = GetRecordList(deleteEntity, message);
            if (talentWorkingTableList.Count != 0)
                return talentWorkingTableList;
            else
            {
                deleteEntity.Mode = "Edit";
                return GetRecordList(deleteEntity, message);
            }
        }

        public List<SetupProductTalentEntity> AddNewRow(SetupProductTalentModelEntity addRowEntity, ExceptionMessage message)
        {
            _SetupProductTalentWorkingTableUpdateRepo.SaveUpdateDeleteSPData(SetStructuredParameter(addRowEntity), false, SPParamType.Structured, message);
            return GetRecordList(addRowEntity, message);
        }

        private object SetSaveUpdateParams(SetupProductTalentEntity entity, char action)
        {
            return new
            {
                @Pproduct_id = entity.ProductId,
                @Pcontract_version_id = entity.ContractVersionId,
                @Ptalent_mfm_id = entity.TalentMadeForMarketId,
                @Ptalent_stk_role_id = entity.TalentStakeholderRoleId,
                @Pcontract_dt = entity.ContractDate.ToDatabaseValue(),
                @Poverride_contract_version_id = entity.OverrideContractVersionId,
                @Ppayee_stk_role_id = entity.PayeeStakeholderRoleId,
                @Ppayee_type_cd = entity.PayeeType.ToDatabaseValue(),
                @Plegacy_id = entity.PayeeLegacyId.ToDatabaseValue(),
                @Pauto_calc_ind = 1,
                @Ptalent_role_id = entity.TalentRoleId,
                @Pdays_worked = entity.DaysWorked,
                @Pinit_comp_amt = entity.InitCompAmount,
                @Ppt_base_amt = entity.PtBaseAmount,
                @Pappl_min_amt = entity.ApplicationMinAmount,
                @Padditional_fees_amt = entity.AdditionalFeesAmount,
                @Ptheatrical_min_amt = DBNull.Value,
                @Ppro_rata_pct = entity.ProRataPercentage.ToDatabaseValue(),
                @Ppay_tax_cd = entity.PayTaxCode.ToDatabaseValue(),
                @Pcity_cd = entity.CityCode.ToDatabaseValue(),
                @Ppay_pension_ind = entity.PayPensionCheckbox ? 1 : 0,
                @Punits_123 = entity.Units,
                @Ppickup_ts_units = entity.PickupTimeSalaryUnits,
                @Pbase_units = entity.BaseUnits,
                @Psupp_pen_ceiling_amt = entity.SuppPenCeilingAmount,
                @Pother_pen_ceiling_amt = entity.OtherPenCeilingAmount,
                @Pparticipant_ind = entity.ParticipantCheckbox ? 1 : 0,
                @Precoup_amt = entity.RecoupAmount,
                @Precouped_amt = entity.RecoupedAmount,
                @Psystem_appl_min_amt = entity.SystemApplicationMinAmount,
                @Psystem_theatrical_min_amt = DBNull.Value,
                @Psystem_units_123 = entity.SystemUnits,
                @Psystem_pickup_ts_units = entity.SystemPickupTimeSalaryUnits,
                @Psystem_base_units = entity.SystemBaseUnits,
                @Pjob_category_cd = entity.JobCategoryCode,
                @Pnbr_of_like_talent_roles = entity.NumberOfLikeTalentRoles,
                @Ppickup_base_amt = entity.BaseAmount,
                @Pbase_amt = entity.BaseAmount,
                @Psystem_supp_pen_ceiling_amt = entity.SystemSuppPenCeilingAmount,
                @Psystem_other_pen_ceiling_amt = entity.SystemOtherPenCeilingAmount,
                @Psystem_pt_base_amt = entity.SystemPtBaseAmount,
                @Pstar_ind = entity.StarIndicator,
                @Ppension_bf_amt = entity.PensionBfAmount,
                @Pminor_withhold = entity.MinorWithHolding,
                @Pstreaming_min = entity.StreamingMin,
                @PWGATeamFlag = entity.WgaTeamFlag.ToDatabaseValue(),
                @Phbsvod_min_amt = entity.HBSVODMinAmount,
                @Psystem_hbsvod_min_amt = entity.SystemHBSVODMinAmount,
                @Pffre_min_amt = entity.FFREMinAmount,
                @Psystem_ffre_min_amt = entity.SystemFFREMinAmount,
                @PAction = action
            };
        }

        public object SetStructuredParameter(SetupProductTalentModelEntity recordsToAdd)
        {
            object objparamsTemp = null;
            DataTable table = new DataTable();
            table.Columns.Add("product_id", typeof(int));
            table.Columns.Add("guild_stk_role_id", typeof(int));
            table.Columns.Add("contract_version_id", typeof(int));
            table.Columns.Add("talent_mfm_id", typeof(int));
            table.Columns.Add("payee_legacy_id", typeof(string));
            table.Columns.Add("talent_ssn", typeof(string));
            table.Columns.Add("talent_stk_role_id", typeof(int));
            table.Columns.Add("talent_name", typeof(string));
            table.Columns.Add("payee_stk_role_id", typeof(int));
            table.Columns.Add("contract_dt", typeof(DateTime));
            table.Columns.Add("override_contract_version_id", typeof(int));
            table.Columns.Add("job_category_cd", typeof(string));
            table.Columns.Add("days_worked", typeof(decimal));
            table.Columns.Add("init_comp_amt", typeof(decimal));
            table.Columns.Add("pt_base_amt", typeof(decimal));
            table.Columns.Add("hbsvod_min_amt", typeof(decimal));
            table.Columns.Add("pay_tax_cd", typeof(string));
            table.Columns.Add("city_cd", typeof(string));
            table.Columns.Add("pay_pension_ind", typeof(bool));
            table.Columns.Add("supp_pen_ceiling_amt", typeof(decimal));
            table.Columns.Add("other_pen_ceiling_amt", typeof(decimal));
            table.Columns.Add("participant_ind", typeof(bool));
            table.Columns.Add("wga_team_flg", typeof(string));
            table.Columns.Add("recoup_amt", typeof(decimal));
            table.Columns.Add("appl_min_amt", typeof(decimal));
            table.Columns.Add("streaming_min", typeof(decimal));
            table.Columns.Add("ffre_min_amt", typeof(string));
            table.Columns.Add("theatrical_min_amt", typeof(string));
            table.Columns.Add("pro_rata_pct", typeof(string));
            table.Columns.Add("units_123", typeof(decimal));
            table.Columns.Add("pickup_ts_units", typeof(decimal));
            table.Columns.Add("base_amt", typeof(decimal));
            table.Columns.Add("recouped_amt", typeof(decimal));
            table.Columns.Add("product_talent_list_id", typeof(long));
            table.Columns.Add("error", typeof(string));

            foreach (SetupProductTalentEntity record in recordsToAdd.SetupProductTalentList)
            {
                table.Rows.Add(recordsToAdd.ProductId, record.GuildStakeholderRoleId, record.ContractVersionId, record.TalentMadeForMarketId, record.PayeeLegacyId,
                    record.TalentSSN, record.TalentStakeholderRoleId, record.TalentName, record.PayeeStakeholderRoleId, Convert.ToDateTime(record.ContractDate),
                    record.OverrideContractVersionId, record.JobCategoryCode != null ? record.JobCategoryCode.ToString() : null, record.DaysWorked,
                    record.InitCompAmount, record.PtBaseAmount, record.HBSVODMinAmount, record.PayTaxCode, record.CityCode, record.PayPensionCheckbox,
                    record.SuppPenCeilingAmount, record.OtherPenCeilingAmount, record.ParticipantCheckbox, record.WgaTeamFlag, record.RecoupAmount, record.ApplicationMinAmount,
                    record.StreamingMin, record.FFREMinAmount, record.TheatricalMinAmount, record.ProRataPercentage, record.Units, record.PickupTimeSalaryUnits,
                    record.BaseAmount, record.RecoupedAmount, record.ProductTalentListId, record.Error
                    );
            }
            return objparamsTemp = new { @dt = table };
        }

        private void rangeValidation(decimal? inputValue, double minRannge, double maxRange, string errorField, StringBuilder errorMsg)
        {
            if (!(Convert.ToDouble(inputValue) >= minRannge && Convert.ToDouble(inputValue) <= maxRange))
                errorMsg.Append(errorField + " should range only between " + minRannge + " and " + maxRange + ". ");
        }

        private List<SetupProductTalentEntity> sortGridForError(List<SetupProductTalentEntity> gridData)
        {
            gridData.Where(o => (o.Error != null && o.GuildStakeholderRoleId == 1028)).ToList().ForEach(o => { o.Priority = 1; });
            gridData.Where(o => (o.Error != null && o.GuildStakeholderRoleId == 1040)).ToList().ForEach(o => { o.Priority = 2; });
            gridData.Where(o => (o.Error != null && o.GuildStakeholderRoleId == 1066)).ToList().ForEach(o => { o.Priority = 3; });
            gridData.Where(o => (o.Error != null && o.GuildStakeholderRoleId == 1065)).ToList().ForEach(o => { o.Priority = 4; });
            gridData.Where(o => (o.Error != null && o.GuildStakeholderRoleId == 1038)).ToList().ForEach(o => { o.Priority = 5; });
            gridData.Where(o => (o.Error != null && o.GuildStakeholderRoleId == null)).ToList().ForEach(o => { o.Priority = 6; });
            return gridData.OrderByDescending(i => (i.Error != null ? 1 : 0)).ThenBy(o => o.Priority).ToList();
        }

        private void MergeErrors(StringBuilder errorMsg, ExceptionMessage exceptionMessage)
        {
            for (int i = 0; i < exceptionMessage.UserMessages.Count - 1; i++)
                errorMsg.Append(exceptionMessage.UserMessages[i]);
        }
    }
}