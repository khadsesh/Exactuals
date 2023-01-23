using BusinessModelEntities.Common;
using BusinessModelEntities.HelperClasses;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;
namespace BusinessLayer.Common
{
    public class BLAutocomplete : IBLAutocomplete
    {
        private readonly IAutocompleteRepository _AutocompleteRepo;
        private const int GLItemCodeTypeInd = 1;
        private const string ALL = "ALL";

        public BLAutocomplete(IAutocompleteRepository securityAutocompleteRepo)
        {
            _AutocompleteRepo = securityAutocompleteRepo;
        }

        public List<AutoCompleteItem> SearchAutocomplete(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            object objparams = new { @PApplId = DBNull.Value };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetApplicationList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteItem> SearchRoleAutocomplete(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            object objparams = new { @PApplId = seartchContext.ItemValue, @PRoleId = DBNull.Value };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetRoleList(objparams, message);
            ModelData.Where(m => m.ItemData.ToString().ToLower().Contains((seartchContext.ItemData ?? "").ToLower())).ToList();
            if (seartchContext.SortOrder == "1")
                ProcessDefaultItem(ModelData, 0, "None");
            return ModelData;
        }

        public List<AutoCompleteItem> SearchSystemCodeAutocomplete(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @PCodetype = searchContext.ItemData, @PActivity_ind = MarketSystemCodesActivity.Autocomplete };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetSystemCodeList(objparams, message);
            if (searchContext.ItemData == "ITEM_CATEGORY")
            {
                if (searchContext.SortOrder == "2")
                {
                    ProcessDefaultItem(ModelData, 0, "Select One");
                }
                else
                    ProcessDefaultItem(ModelData, null, "ALL");
            }
            return ModelData;
        }

        public List<AutoCompleteStrItem> SearchReportAutocomplete(ExceptionMessage message)
        {
            object objparams = new { };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetReportList(objparams, message);
            var data = ModelData.FindAll(d => d.ItemData.ToUpper().Contains("PARAMOUNT"));
            if (data.Count > 0)
            {
                ModelData.RemoveAll(d => d.ItemData.ToUpper().Contains("PARAMOUNT"));
                ModelData.InsertRange(0, data);
            }
            ProcessDefaultItem(ModelData, null, "ALL");
            return ModelData;
        }

        public List<AutoCompleteItem> SearchSystemCodeNetAutoComplete(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            object objparams = new { @PCodetype = seartchContext.ItemData, @PActivity_ind = MarketSystemCodesNetActivity.Autocomplete };
            List<AutoCompleteItem> ModelData = new List<AutoCompleteItem>();
            if (seartchContext.ItemData == "ITEM_CATEGORY")
                ModelData = _AutocompleteRepo.GetSystemCodeListDescription(objparams, message);
            else
            {
                ModelData = _AutocompleteRepo.GetSystemCodeList(objparams, message);
                if (seartchContext.SortOrder == "1")
                {
                    ModelData = ModelData.OrderBy(o => o.ItemData).ToList();
                }
            }
            if (seartchContext.ItemData == "PRODUCT_TYPE")
            {
                ProcessDefaultItem(ModelData, null, "All");

            }
            return ModelData;
        }

        public List<AutoCompleteItem> GetSystemCodesList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @in_search_code = searchContext.ItemData };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetSystemCodesList(objparams, message);
            if ((searchContext.ItemData == "DB_LOCATION_TBLS" || searchContext.ItemData == "UOM") && searchContext.SortOrder == "1")
                ProcessDefaultItem(ModelData, 0, "Select One");
            else
            {
                switch (searchContext.ItemData)
                {
                    case "STK_ROLE":
                        ProcessDefaultItem(ModelData, 0, "ALL");
                        break;
                    case "PYMT_DELIVERY":
                        ProcessDefaultItem(ModelData, 0, "(N/A)");
                        break;
                    case "PYMT_METHOD_CD":
                        ProcessDefaultItem(ModelData, 0, "(N/A)");
                        break;
                    case "TAXID_TYPE":
                        if (searchContext.SortOrder == "1")
                            ProcessDefaultItem(ModelData, null, "ALL");
                        break;
                    default:
                        break;
                }
            }
            return ModelData;
        }

        public List<AutoCompleteStrItem> SearchMktR2MList(ExceptionMessage message)
        {
            object objparams = new { };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetMktR2MList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> SearchMktCodeList(AutoCompleteStrItem seartchContext, ExceptionMessage message)
        {
            object objparams = new { @Pmktind = seartchContext.ItemValue };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetMktCodeList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetReassignContractList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = null;
            if (seartchContext.ItemValue == 1002)
            {
                ModelData = _AutocompleteRepo.GetUserAssignResidualList(message);
            }
            else
            {
                object objparams = new { @plist_type = seartchContext.ItemData };
                ModelData = _AutocompleteRepo.GetUserAssignList(objparams, message);
            }
            return ModelData;
        }

        public List<AutoCompleteComplexItem> GetProductLocationTaxList(AutoCompleteComplexItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Ptaxcd = searchContext.ItemValue == null ? 1 : Convert.ToInt32(searchContext.ItemValue) };
            List<AutoCompleteComplexItem> ModelData = _AutocompleteRepo.GetProductLocationTaxList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteItem> GetProductTitleList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @PCount = searchContext.ItemValue, @PSearchText = searchContext.ItemData.Replace("'", "''"), @PfamilyProduct_id = DBNull.Value };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetProductTitleList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteItem> GetMktSystemCodeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @PCodetype = searchContext.ItemData, @PActivity_ind = searchContext.ItemValue };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetMktSystemCodeList(objparams, message);
            switch (searchContext.ItemData)
            {
                case "PART_GROUP_TYPE":
                    ProcessDefaultItem(ModelData, 0, "None");
                    break;
                case "HOLD_TYPE":
                    if (searchContext.SortOrder == "1")
                        ProcessDefaultItem(ModelData, 0, "None");
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public List<AutoCompleteItem> GetStakeHolderOnHoldAddressList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pstk_id = searchContext.ItemValue };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetStakeHolderOnHoldAddressList(objparams, message);
            ProcessDefaultItem(ModelData, 0, "All");
            return ModelData;
        }

        public List<AutoCompleteItem> GetContractPayeeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pcontract_id = searchContext.ItemValue };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetContractPayeeList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetGLLocationList(ExceptionMessage message)
        {
            object objparams = new { @Ptype_ind = GLItemCodeTypeInd };
            if (GLItemCodeTypeInd == 1)
                return _AutocompleteRepo.GetGLLocationList(objparams, message);
        }

        public List<AutoCompleteStrItem> GetGLSourceList(ExceptionMessage message)
        {
            object objparams = new { @Precent_ind = GLItemCodeTypeInd };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetGLSourceList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteItem> GetWindowNameTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @PSystemCode = searchContext.ItemValue };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetWindowTypeList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetExpressionFunctionList(ExceptionMessage message)
        {

            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "IF", ItemData = "IF" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "ELSE", ItemData = "ELSE" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "THEN", ItemData = "THEN" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "SUM()", ItemData = "SUM" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "MIN()", ItemData = "MIN" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "MAX()", ItemData = "MAX" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "TODAY", ItemData = "TODAY" });

            return ModelData;
        }

        public List<AutoCompleteStrItem> GetExpressionOperatorList(ExceptionMessage message)
        {

            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "LT", ItemData = "<" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "GT", ItemData = ">" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "LE", ItemData = "<=" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "GE", ItemData = ">=" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "PLUS", ItemData = "+" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "MINUS", ItemData = "-" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "MULTIPLY", ItemData = "*" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "DEVIDE", ItemData = "/" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "EQ", ItemData = "=" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "NE", ItemData = "<>" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "LP", ItemData = "(" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "RP", ItemData = ")" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "AND", ItemData = "AND" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "OR", ItemData = "OR" });
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetTerritoryTypeLangList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @typein = searchContext.ItemData };
            List<AutoCompleteStrItem> ModelData = null;
            if (searchContext.ItemData.Trim().ToLower() == "type")
                ModelData = _AutocompleteRepo.GetTerritoryTypeList(objparams, message);
            if (searchContext.ItemData.Trim().ToLower() == "lang")
                ModelData = _AutocompleteRepo.GetTerritoryLangList(objparams, message);
            if (searchContext.SortOrder == "1")
                ProcessDefaultItem(ModelData, "", "ALL");
            return ModelData;
        }

        public List<AutoCompleteComplexItem> GetStakeHolderOnHoldReleaseDates(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Phold_id = Convert.ToInt32(searchContext.ItemValue) };
            List<AutoCompleteComplexItem> ModelData = _AutocompleteRepo.GetStakeHolderOnHoldReleaseDates(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetTerritoryGroupList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @root_terr_cd = searchContext.ItemData };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetTerritoryGroupList(objparams, message);
            if (searchContext.Sort == "1")
            {
                ModelData = ModelData.Where(m => m.ItemValue.ToUpper() == "WW")
                        .Select(s => new AutoCompleteStrItem { ItemValue = s.ItemValue, ItemData = s.ItemValue + "-" + s.ItemData })
                        .ToList();
            }

            return ModelData;
        }

        public List<AutoCompleteStrItem> GetGLCodeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pglsrc_cd = searchContext.ItemValue,
                @Pgl_cd = DBNull.Value,
                @Pgl_desc = DBNull.Value,
                @Plvl1 = DBNull.Value,
                @Plvl2 = DBNull.Value,
                @Plvl3 = DBNull.Value,
                @Plvl4 = DBNull.Value,
                @Plvl5 = DBNull.Value,
                @Plvl6 = DBNull.Value,
                @PDir = "X",
                @POld_gl_source_cd = DBNull.Value,
                @POld_gl_cd = DBNull.Value,
                @PDebug = DBNull.Value
            };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetGLCodeList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetMktR2MListDescription(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetMktR2MListDescription(objparams, message);
            if (searchContext.SortOrder == "1")
                ProcessDefaultItem(ModelData, "", "None");
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetMktR2MListCode(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetMktR2MListCode(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteItem> GetSystemFrequencySourceCodes(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pind = searchContext.ItemValue, @PFin_ind = (int?)Convert.ToUInt32(searchContext.ItemData) };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetSystemFrequencySourceCodes(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetSystemCalendarSourceCodes(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "2")
            {
                object objparams = new { @Pind = searchContext.ItemValue };
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetSystemCalendarSourceCodesValue(objparams, message);
                return ModelData;
            }
            else
            {
                object objparams = new { @Pind = searchContext.ItemValue, @PFin_ind = (int?)Convert.ToUInt32(searchContext.ItemData) };
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetSystemCalendarSourceCodes(objparams, message);
                return ModelData;
            }
        }

        public List<AutoCompleteStrItem> GetTableColumnNames(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @table_name = searchContext.ItemData };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetTableColumnNames(objparams, message);
            if (searchContext.Sort == "1")
                ProcessDefaultItem(ModelData, "0", "Select One");
            return ModelData;
        }

        public List<AutoCompleteItem> GetActivityList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetActivityList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetUserList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new object();
            if (searchContext.ItemData != null)
            {
                objparams = new { @Pjob_title_cd = (int?)Convert.ToUInt32(searchContext.ItemData) };
            }
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetUserList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteItem> GetSystemCodeListCommonCode(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @PCodetype = searchContext.ItemData, @PActivity_ind = (Int16)MarketSystemCodesActivity.AutocompleteCommonCode };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetSystemCodeListCommonCode(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetMarketGroupList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pselind = searchContext.ItemValue };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetMarketGroupList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetDaysIntervalList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @PTypeInd = searchContext.ItemValue, @PCalSourceCode = searchContext.ItemData };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetDaysIntervalList(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteComplexItem> GetComplexSystemCodeList(AutoCompleteComplexItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @PCodetype = searchContext.ItemData, @PActivity_ind = (Int16)MarketSystemCodesActivity.AutocompleteCommonCode };
            List<AutoCompleteComplexItem> ModelData = _AutocompleteRepo.GetComplexSystemCodeList(objparams, message);
            if (searchContext.Sort == "1")
            {
                ModelData.ForEach(e => e.ItemData = e.ItemAbbreviation);
            }
            return ModelData;
        }

        private void ProcessDefaultItem(List<AutoCompleteItem> listItem, Int32? itemValue, string itemData)
        {
            listItem.Insert(0, new AutoCompleteItem { ItemValue = itemValue, ItemData = itemData });
        }

        private void ProcessDefaultItem(List<AutoCompleteStrItem> listItem, string itemValue, string itemData)
        {
            listItem.Insert(0, new AutoCompleteStrItem { ItemValue = itemValue, ItemData = itemData });
        }

        public List<AutoCompleteStrItem> GetSystemSourceCodes(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pind = searchContext.ItemValue, @PFin_ind = searchContext.ItemData };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetSystemSourceCodes(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetCalcMasterR2MSourceList(ExceptionMessage message)
        {
            return _AutocompleteRepo.GetCalcMasterR2MSourceList(message);
        }

        public List<AutoCompleteStrItem> GetPreviousPeriodsList()
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "00", ItemData = "CURRENT" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "01", ItemData = "1st Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "02", ItemData = "2nd Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "03", ItemData = "3rd Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "04", ItemData = "4th Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "05", ItemData = "5th Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "06", ItemData = "6th Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "07", ItemData = "7th Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "08", ItemData = "8th Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "09", ItemData = "9th Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "10", ItemData = "10th Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "11", ItemData = "11th Previous" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "12", ItemData = "12th Previous" });

            return ModelData;
        }

        public List<AutoCompleteItem> GetTemplateTerritoryList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Plistnull = searchContext.ItemData, @PAppl_Id = searchContext.ItemValue };
            return _AutocompleteRepo.GetTemplateTerritoryList(objparams, message);
        }

        public List<AutoCompleteStrItem> GetSuspendedSourceCodeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { };
            return _AutocompleteRepo.GetSuspendedSourceCodeList(objparams, message);
        }

        public List<AutoCompleteItem> GetSuspendedScheduleDateList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Psource_cd = searchContext.ItemData,
                @Pind = searchContext.ItemValue,
                @Pschedule_id = DBNull.Value
            };
            return _AutocompleteRepo.GetSuspendedScheduleDateList(objparams, message);
        }

        public List<AutoCompleteItem> GetSuspendedScheduleDateTimeList(string sourceCode, string indicator, string scheduleId, ExceptionMessage message)
        {
            object objparams = new
            {
                @Psource_cd = sourceCode,
                @Pind = indicator,
                @Pschedule_id = scheduleId
            };
            return _AutocompleteRepo.GetSuspendedScheduleDateTimeList(objparams, message);
        }

        public List<AutoCompleteStrItem> GetSuspendedSortList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Psource_cd = searchContext.ItemData,
                @PAllCol = searchContext.ItemValue

            };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetSuspendedSortList(objparams, message);
            var lst = (from s in ModelData
                       select new AutoCompleteStrItem
                       { ItemData = s.ItemData, ItemValue = string.Concat("error_data_col", s.ItemValue.ToString()), Sort = s.SortOrder })
                     .Take(5).ToList();
            if (lst != null && lst.Count > 0)
                lst.AddRange(new List<AutoCompleteStrItem>
                {
                new AutoCompleteStrItem { ItemData = "Amount", ItemValue = "amount" },
                new AutoCompleteStrItem { ItemData = "Error Description", ItemValue = "error_description" }
                });
            return lst;
        }

        public List<AutoCompleteStrItem> GetFeederSystemSourceCodes(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pind = searchContext.ItemValue, @PFin_ind = (int?)Convert.ToUInt32(searchContext.ItemData) };
            return _AutocompleteRepo.GetFeederSystemSourceCodes(objparams, message);
        }

        public List<AutoCompleteStrItem> GetSystemSourceCodesDescription(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pind = searchContext.ItemValue, @PFin_ind = searchContext.ItemData };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetSystemSourceCodesDescription(objparams, message);
            if (searchContext.Sort == "1")
                ProcessDefaultItem(ModelData, ALL, ALL);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetSystemSourceCodesFeeder(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pind = searchContext.ItemValue, @PFin_ind = searchContext.ItemData };
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetSystemSourceCodesFeeder(objparams, message);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetCalcMasterSourcePriorPeriod(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetCalcMasterSourcePriorPeriod(new { @Source = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetFeederSystemList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetFeederSystemList(new { @Pind = Convert.ToInt32(searchContext.ItemValue) }, message);
        }

        public List<AutoCompleteItem> GetRevenueExpenseSortTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteItem> ModelData = new List<AutoCompleteItem>();
            ModelData.Add(new AutoCompleteItem { ItemValue = 1, ItemData = "Product Name" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 2, ItemData = "G/L Description" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 3, ItemData = "Territory Name" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 4, ItemData = "MFM" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 5, ItemData = "R2M" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 6, ItemData = "Dollar Ascending" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 7, ItemData = "Dollar Descending" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 6, ItemData = "Unit Ascending" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 7, ItemData = "Unit Descending" });
            return ModelData;
        }

        public List<AutoCompleteComplexItem> GetProductCategoryTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteComplexItem> ModelData = new List<AutoCompleteComplexItem>();
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "ERA_PID", ItemData = "Product Id", ItemAbbreviation = CriteriaType.Numeric.ToString(), });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "ERA_TTL", ItemData = "Title", ItemAbbreviation = CriteriaType.String.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "ERA_PDT", ItemData = "Product Type", ItemAbbreviation = CriteriaType.Equal.ToString(), Sort = CriteriaValue.ProductType.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "ERA_LVL", ItemData = "Level", ItemAbbreviation = CriteriaType.Equal.ToString(), Sort = CriteriaValue.Level.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "PAR_PDT", ItemData = "Paris Product type", ItemAbbreviation = CriteriaType.Equal.ToString(), Sort = CriteriaValue.ParisProductType.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "PI_SGNO", ItemData = "PI SGENNO", ItemAbbreviation = CriteriaType.Numeric.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "PI_TTL", ItemData = "PI Title", ItemAbbreviation = CriteriaType.String.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "PI_SYSN", ItemData = "PI SYSNUMID", ItemAbbreviation = CriteriaType.Equal.ToString(), Sort = CriteriaValue.PISYSNUMD.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "PI_SYSP", ItemData = "PI SYSPROD", ItemAbbreviation = CriteriaType.String.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "PI_PICN", ItemData = "PI PICNBR", ItemAbbreviation = CriteriaType.String.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "PI_UPDN", ItemData = "PI UPDNBR", ItemAbbreviation = CriteriaType.String.ToString() });
            return ModelData;
        }

        public List<AutoCompleteComplexItem> GetCriteriaTypeList(AutoCompleteComplexItem searchContext, ExceptionMessage message)
        {
            return GetCompleteCriteriaTypeList().Where(s => s.ItemAbbreviation == searchContext.ItemAbbreviation).ToList();
        }

        private static List<AutoCompleteComplexItem> GetCompleteCriteriaTypeList()
        {
            List<AutoCompleteComplexItem> ModelData = new List<AutoCompleteComplexItem>();
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "EQ", ItemData = "Equal To", ItemAbbreviation = CriteriaType.Numeric.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "GT", ItemData = "Greater Than", ItemAbbreviation = CriteriaType.Numeric.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "LT", ItemData = "Less Than", ItemAbbreviation = CriteriaType.Numeric.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "NE", ItemData = "Not Equal To", ItemAbbreviation = CriteriaType.Numeric.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "EQ", ItemData = "IS", ItemAbbreviation = CriteriaType.Equal.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "SW", ItemData = "Starts With", ItemAbbreviation = CriteriaType.String.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "CO", ItemData = "Contains", ItemAbbreviation = CriteriaType.String.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "EQ", ItemData = "IS", ItemAbbreviation = CriteriaType.String.ToString() });
            ModelData.Add(new AutoCompleteComplexItem { ItemValue = "EW", ItemData = "Ends With", ItemAbbreviation = CriteriaType.String.ToString() });
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetLicenseSortTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "A", ItemData = "LICENSE NBR ASC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "D", ItemData = "LICENSE NBR DESC" });
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetRevenueExpenseSourceCode(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Plimit_ind = searchContext.ItemValue,
                @Ptype_ind = searchContext.ItemData,
            };
            if (searchContext.SortOrder == "1")
            {
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetRevenueExpenseSourceCode(objparams, message);
                ProcessDefaultItem(ModelData, "All", "ALL");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetRevenueExpenseSourceCode(objparams, message);
        }

        public List<AutoCompleteComplexItem> GetRevenueExpenseScheduleDate(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Psource_cd = searchContext.ItemValue

            };
            return _AutocompleteRepo.GetRevenueExpenseScheduleDate(objparams, message);
        }

        public List<AutoCompleteComplexItem> GetRevenueExpenseScheduleDateTime(string sourceCode, int DayId, int ScheduleId, ExceptionMessage message)
        {
            object objparams = new
            {
                @Psource_cd = sourceCode,
                @Pday_id = DayId,
                @Pschedule_id = ScheduleId
            };
            return _AutocompleteRepo.GetRevenueExpenseScheduleDateTime(objparams, message);
        }

        public List<AutoCompleteStrItem> GetDataOriginSourceCodeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Ptype_ind = searchContext.ItemValue
            };
            return _AutocompleteRepo.GetDataOriginSourceCodeList(objparams, message);
        }

        public List<AutoCompleteStrItem> GetMarketGlCodeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "1")
            {
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetMarketGlCodeList(new { }, message);
                ProcessDefaultItem(ModelData, "All", "ALL");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetMarketGlCodeList(new { }, message);
        }

        public List<AutoCompleteItem> GetDistributionChannelList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetDistributionChannelList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetProductTypeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetProductTypeList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetSystemNumericId(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetSystemNumericId(new { }, message);
        }

        public List<AutoCompleteStrItem> GetLicenseSourceList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetLicenseSourceList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetTableIndicatorTypeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "R", ItemData = "Rev/Exp" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "P", ItemData = "Prod Cost" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "H", ItemData = "Home Video" });
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetRevenueExpenseLevelList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "Title", ItemData = "Title" });
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetDataOriginSource(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Ptype_ind = (int?)Convert.ToUInt32(searchContext.ItemValue) };
            return _AutocompleteRepo.GetDataOriginSource(objparams, message);
        }

        public List<AutoCompleteStrItem> GetTitleSeriesSelectionTypeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            if (searchContext.ItemValue == "R" || searchContext.ItemValue == "P")
            {
                ModelData.Add(new AutoCompleteStrItem { ItemValue = "T", ItemData = "Title" });
                ModelData.Add(new AutoCompleteStrItem { ItemValue = "S", ItemData = "Series" });
            }
            else
            {
                ModelData.Add(new AutoCompleteStrItem { ItemValue = "H", ItemData = "Selection" });
            }
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetDataStagingConsoleUserList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetDataStagingConsoleUserList(new { }, message);
            ProcessDefaultItem(ModelData, null, ALL);
            return ModelData;

        }

        public List<AutoCompleteItem> GetDataStagingConsoleActionList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetDataStagingConsoleActionList(new { @Papplication_role_id = searchContext.ItemValue }, message);
            if (searchContext.SortOrder == "1")
                ProcessDefaultItem(ModelData, null, ALL);
            else
            {
                List<AutoCompleteItem> objDefaultOrder = new List<AutoCompleteItem>();
                objDefaultOrder.Add(new AutoCompleteItem { ItemData = "SUSPEND - ACCEPT", SortOrder = "1" });
                objDefaultOrder.Add(new AutoCompleteItem { ItemData = "ROLL FORWARD", SortOrder = "2" });
                objDefaultOrder.Add(new AutoCompleteItem { ItemData = "SUM", SortOrder = "3" });
                objDefaultOrder.Add(new AutoCompleteItem { ItemData = "RESUM", SortOrder = "4" });
                objDefaultOrder.Add(new AutoCompleteItem { ItemData = "FINALIZE", SortOrder = "5" });
                objDefaultOrder.Add(new AutoCompleteItem { ItemData = "FULL BACKOUT", SortOrder = "6" });
                objDefaultOrder.Add(new AutoCompleteItem { ItemData = "CLOSE PERIOD", SortOrder = "7" });
                objDefaultOrder.Add(new AutoCompleteItem { ItemData = "CALCULATE", SortOrder = "8" });

                (from d in objDefaultOrder
                 join m in ModelData on d.ItemData.ToUpper().Trim() equals m.ItemData.ToUpper().Trim()
                 select new { m, d }).ToList().ForEach(e => e.m.SortOrder = e.d.SortOrder);
            }

            (from m in ModelData
             where m.SortOrder is null
             select new { m }).ToList().ForEach(e => e.m.SortOrder = ModelData.Count.ToString()
              );

            return ModelData.Except(ModelData.FindAll(m => m.ItemData.ToUpper().Trim() == "LOAD SOURCE" || m.ItemData.ToUpper().Trim() == "UNLOAD SOURCE")).ToList().OrderBy(i => Int32.Parse(i.SortOrder)).ToList();
        }

        public List<AutoCompleteItem> GetDataStagingConsoleStatusList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetDataStagingConsoleStatusList(new { }, message);
            ProcessDefaultItem(ModelData, null, ALL);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetTempDataStagingUploadSourceCode(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTempDataStagingUploadSourceCode(new { @PType_ind = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetSortTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "P", ItemData = "Product" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "S", ItemData = "GL Source Code" });
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetSortTableLicenceContractSortTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "A0", ItemData = "LICENSEE SRCE ASC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "A1", ItemData = "LICENSEE ID ASC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "D1", ItemData = "LICENSEE ID DESC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "A2", ItemData = "LICENSEE NAME ASC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "D2", ItemData = "LICENSEE NAME DESC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "A3", ItemData = "CONTRACT SRCE ASC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "A4", ItemData = "CONTRACT ID ASC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "D4", ItemData = "CONTRACT ID DESC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "A5", ItemData = "CONTRACT NAME ASC" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "D5", ItemData = "CONTRACT NAME DESC" });
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetMktSystemCodeList(AutoCompleteItem searchContext, ExceptionMessage message, bool itemvalueIsString)
        {
            return _AutocompleteRepo.GetMktSystemCodeList(new { @PCodetype = searchContext.ItemData, @PActivity_ind = searchContext.ItemValue }, message, itemvalueIsString);
        }

        public List<AutoCompleteStrItem> GetMappingTablesTerritoryTypeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "RC", ItemData = "RC - REVENUE & COST" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "VP", ItemData = "VP - VIDEO PARTICIPATIONS" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "TV", ItemData = "TVGL - TV G/L" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "SAPC", ItemData = "SAP - C" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "SAPF", ItemData = "SAP - F" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "SAPU", ItemData = "SAP - U" });
            if (searchContext.Sort == "1")
                ModelData.Add(new AutoCompleteStrItem { ItemValue = "OPSC", ItemData = "OPS" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetDataStagingSourceCodesTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pind = searchContext.ItemValue, @PFin_ind = (int?)Convert.ToUInt32(searchContext.ItemData) };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetDataStagingSourceCodesTypeList(objparams, message);
            if (searchContext.SortOrder == BusinessUtilities.DataStagingRequestStatus)
                ProcessDefaultItem(ModelData, null, ALL);
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetPymtSignatureList(AutoCompleteStrItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPymtSignatureList(new { @PSystem_userid = DBNull.Value }, message);
        }

        public List<AutoCompleteStrItem> GetFeeTemplateList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetFeeTemplateList(new { }, message);
        }

        public List<AutoCompleteItem> GetTempStatementList(int? contractId, string flag, int? statementcategoryCode, string fixedRollingIndicator, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTempStatementList(
            new
            {
                @Pcontract_id = contractId,
                @Pflag = flag,
                @Pstmt_category_cd = statementcategoryCode,
                @Pfixed_rolling_ind = fixedRollingIndicator
            },

            message);
        }

        public List<AutoCompleteItem> GetContractAndObligationList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pid = searchContext.ItemValue, @Pmode = searchContext.ItemData };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetContractAndObligationList(objparams, message);
            if (searchContext.SortOrder == "1")
                ProcessDefaultItem(ModelData, null, ALL);
            return ModelData;
        }

        public List<AutoCompleteComplexItem> GetSetupAdjustmentsDayDateList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteComplexItem> ModelData = _AutocompleteRepo.GetSetupAdjustmentsDayDateList(new { @Pstmt_id = searchContext.ItemValue }, message);
            ModelData.ForEach(e => e.ItemValue = e.ItemValue.ConvertStringToYYYYMMDD().ToString());
            if (searchContext.SortOrder == "1")
                ModelData.Insert(0, new AutoCompleteComplexItem { ItemValue = null, ItemData = "ALL" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetStmtConversionProductList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pstmt_id = searchContext.ItemValue };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetProductList(objparams, message);
            if (ModelData.Count == 0)
                ProcessDefaultItem(ModelData, null, ALL);
            return ModelData;
        }

        public List<AutoCompleteItem> GetExistingStmtList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pcontract_id = searchContext.ItemValue };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetExistingStmtList(objparams, message);
            if (searchContext.SortOrder == "1")
                ProcessDefaultItem(ModelData, null, ALL);
            return ModelData;
        }

        public List<AutoCompleteItem> GetCommentsReasonList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetCommentsReasonList(new { }, message);
        }

        public List<AutoCompleteItem> GetContractGroupDepartmentList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetContractGroupDepartmentList(new { }, message);
        }

        public List<AutoCompleteItem> GetContractExhibList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pcontract_grp_nbr = searchContext.ItemValue, @Pcontract_nbr = searchContext.ItemData };
            return _AutocompleteRepo.GetContractExhibList(objparams, message);
        }

        public List<AutoCompleteComplexItem> GetStmtTriggerList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pcontract_id = searchContext.ItemValue, @Pstmt_id = searchContext.ItemData };
            return _AutocompleteRepo.GetStmtTriggerList(objparams, message);
        }

        public List<AutoCompleteItem> GetLikeStmtList(string groupid, string stmtid, string limitind, string exhibitstmtid, ExceptionMessage message)
        {
            object objparams = new { @Pgroup_id = groupid, @Pstmt_id = stmtid, @plimit_ind = limitind, @exhibit_stmt_id = exhibitstmtid };
            return _AutocompleteRepo.GetLikeStmtList(objparams, message);
        }

        public List<AutoCompleteItem> GetSystemCodeListDescription(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetSystemCodeListDescription(new { @PCodetype = seartchContext.ItemData, @PActivity_ind = seartchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetProductHeadingList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetProductHeadingList(new { @PgroupId = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetContractLikeContractList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetContractLikeContractList(new { @Pgroup_id = searchContext.ItemValue, @pcontract_id = Convert.ToInt32(searchContext.ItemData) }, message);
        }

        public List<AutoCompleteItem> GetContractTerritoryList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetContractTerritoryList(new { @pgroup_id = searchContext.ItemValue, @pcontract_id = Convert.ToInt32(searchContext.ItemData), @papplication_id = Convert.ToInt32(searchContext.SortOrder) }, message);
        }

        public List<AutoCompleteItem> GetSapGlAccountList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetSapGlAccountList(new { }, message);
        }

        public List<AutoCompleteItem> GetWgaFlagsList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetWgaFlagsList(new { @PCodetype = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetContractstakeholderList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetContractstakeholderList(new { @Prole_desc = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetMarketSystemCodeDescriptionList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @PCodetype = searchContext.ItemData, @PActivity_ind = searchContext.ItemValue != null ? searchContext.ItemValue.ToString() : MarketSystemCodesNetActivity.Autocomplete.ToString() };
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetSystemCodeListDescription(objparams, message);
            if (searchContext.SortOrder == "1")
                ProcessDefaultItem(ModelData, null, ALL);
            if (searchContext.SortOrder == "2")
                ProcessDefaultItem(ModelData, -1, "None");
            return ModelData;
        }

        public List<AutoCompleteItem> GetBreakStmtList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pwiz_id = searchContext.ItemValue, @Pflag = searchContext.ItemData };
            return _AutocompleteRepo.GetBreakStmtList(objparams, message);
        }

        public List<AutoCompleteStrItem> GetPlusTimesList(ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "+", ItemData = "+" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "*", ItemData = "*" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetPaymentDeliveryList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPaymentDeliveryList(new { @PCodetype = seartchContext.ItemData, @PActivity_ind = seartchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetWorkStateList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetWorkStateList(new { @Pusage_ind = seartchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetParticipaintPayeeEmailList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetParticipaintPayeeEmailList(new { @PStkId = seartchContext.ItemValue, @PRoleCD = seartchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetEventList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetEventList(new { }, message);
        }

        public List<AutoCompleteItem> GetParticipaintContractGroupProductList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetParticipaintContractGroupProductList(new { @pgroup_id = seartchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetDisplayTitlesLevelList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "SER", ItemData = "Series" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "SEA", ItemData = "Season" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "EPD", ItemData = "Episode" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetTemplateList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTemplateList(new { @Pcontract_id = seartchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetPresentationTemplateList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPresentationTemplateList(new { @Pwizard_id = seartchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetProMgrQueuePeriod(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { };
            return _AutocompleteRepo.GetProMgrQueuePeriod(objparams, message);
        }

        public List<AutoCompleteStrItem> GetProMgrQueueStatus(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { };
            return _AutocompleteRepo.GetProMgrQueueStatus(objparams, message);
        }

        public List<AutoCompleteStrItem> GetDateOperatorList(ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "eq", ItemData = "=" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "lt", ItemData = "<" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "gt", ItemData = ">" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "le", ItemData = "<=" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "ge", ItemData = ">=" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetProductGroupList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetProductGroupList(new
            {
                @Pstmt_id = seartchContext.ItemData,
                @Plimit_ind = seartchContext.ItemValue
            }, message);
        }

        public List<AutoCompleteStrItem> GetFinancialSourcesList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "1")
                return _AutocompleteRepo.GetIncludeExcludeFinancialSourcesList(new { }, message);
            else
                return _AutocompleteRepo.GetFinancialSourcesList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetLabelList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetLabelList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetSelectionList(AutoCompleteStrItem seartchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetSelectionList(new
            {
                @Pstmt_id = seartchContext.ItemData,
                @Pproduct_id = seartchContext.ItemValue,
                @Plabel_cd = seartchContext.Sort,
            }, message);
        }

        public List<AutoCompleteItem> GetAssignProductSeasonList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetAssignProductSeasonList(new { @Pcontract_id = searchContext.ItemValue, @Pwizard_tv_stmt_id = searchContext.ItemData, @Pseason_product_id = DBNull.Value, @Pflag = searchContext.Sort }, message);
        }

        public List<AutoCompleteItem> GetRollupToList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new
            { @Pwizard_id = searchContext.ItemValue };
            return _AutocompleteRepo.GetRollupToList(objparams, message);
        }

        public List<AutoCompleteItem> GetSameTermAsList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new
            { @Pwizard_id = searchContext.ItemValue };
            return _AutocompleteRepo.GetSameTermAsList(objparams, message);
        }

        public List<AutoCompleteStrItem> GetMaxOperatorList(ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "+", ItemData = "+" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "-", ItemData = "-" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "/", ItemData = "/" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "*", ItemData = "*" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetInterestRateFreqList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetInterestRateFreqList(new { @PFinIndex = seartchContext.ItemValue, @PFreq_cd = seartchContext.ItemData, @pmode = seartchContext.SortOrder }, message);
            return ModelData;
        }

        public List<AutoCompleteItem> GetScheduleAList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetScheduleAList(new { @pStmt_Id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetTerrRegionList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTerrRegionList(new { @Pstmt_id = searchContext.ItemValue, @root_terr_cd = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetGuildList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetGuildList(new { }, message);
        }

        public List<AutoCompleteItem> GetObligationIdList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetObligationIdList(new { @pgroup_id = searchContext.ItemValue, @pstmt_id = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetStmtColumnList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetStmtColumnList(new { @Pstmt_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetEndingAsOfList()
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "01", ItemData = "January" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "02", ItemData = "February" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "03", ItemData = "March" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "04", ItemData = "April" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "05", ItemData = "May" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "06", ItemData = "June" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "07", ItemData = "July" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "08", ItemData = "August" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "09", ItemData = "September" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "10", ItemData = "October" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "11", ItemData = "November" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "12", ItemData = "December" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetStmtItemUpdateContractList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetStmtItemUpdateContractList(new { @Pstmt_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetProMgrQueueHistStatus(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { };
            return _AutocompleteRepo.GetProMgrQueueHistStatus(objparams, message);
        }

        public List<AutoCompleteItem> StmtAdjustmentProductList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.StmtAdjustmentProductList(new { @pStmt_Id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> StmtAdjustmentR2MList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.StmtAdjustmentR2MList(new { @Pmktind = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteComplexItem> StmtAdjustmentDataOriginList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.StmtAdjustmentDataOriginList(new { }, message);
        }

        public List<AutoCompleteItem> GetStmtThirdPartDetail(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetStmtThirdPartDetail(new { @pgroup_id = searchContext.ItemValue, @pstmt_id = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetPriorityStatustList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            object objparams = new { };
            return _AutocompleteRepo.GetPriorityStatustList(objparams, message);
        }

        public List<AutoCompleteStrItem> GetRegionList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetRegionList(new { @Pterr_template_id = searchContext.ItemData, @root_terr_cd = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetSalesCategoryList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetSalesCategoryList(new { }, message);
        }

        public List<AutoCompleteItem> GetStatementList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @preq_id = searchContext.ItemValue,
                @pind = searchContext.ItemData,
            };
            if (searchContext.SortOrder == "1")
            {
                List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetStatementList(objparams, message);
                ProcessDefaultItem(ModelData, null, "ALL");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetStatementList(objparams, message);
        }

        public List<AutoCompleteStrItem> GetPrintStmtContractGroupList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPrintStmtContractGroupList(new { @Pcontract_grp_desc = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetRouteQueueSortOrder(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "contract_nbr", ItemData = "Contract Nbr" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "group_desc", ItemData = "Contract Group Desc" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "participant", ItemData = "Participant" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "financial_status", ItemData = "Financial Status" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "priority", ItemData = "Priority" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "litigation", ItemData = "Litigation" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "audit", ItemData = "Audit" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "period_end_dt", ItemData = "Period Ending" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "due_dt", ItemData = "Due Date" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "status", ItemData = "Status" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "assigend_user", ItemData = "Assigned User" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "activity_comment", ItemData = "Activity Comment" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetEmailStatusList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetEmailStatusList(new { }, message);
        }

        public List<AutoCompleteItem> GetWeekdaysList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteItem> ModelData = new List<AutoCompleteItem>();
            ModelData.Add(new AutoCompleteItem { ItemValue = 2, ItemData = "Monday" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 3, ItemData = "Tuesday" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 4, ItemData = "Wednesday" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 5, ItemData = "Thursday" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 6, ItemData = "Friday" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 7, ItemData = "Saturday" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 1, ItemData = "Sunday" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetOrdinalNumberList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteItem> ModelData = new List<AutoCompleteItem>();
            ModelData.Add(new AutoCompleteItem { ItemValue = 1, ItemData = "First" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 2, ItemData = "Second" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 3, ItemData = "Third" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 4, ItemData = "Fourth" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 5, ItemData = "Last" });
            return ModelData;
        }

        public List<AutoCompleteItem> GetRecurringTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteItem> ModelData = new List<AutoCompleteItem>();
            ModelData.Add(new AutoCompleteItem { ItemValue = 1, ItemData = "One Time" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 2, ItemData = "Daily" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 3, ItemData = "Weekly" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 4, ItemData = "Monthly" });
            ModelData.Add(new AutoCompleteItem { ItemValue = 5, ItemData = "Yearly" });
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetParticipationUserList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetParticipationUserList(new { @Pdept_cd = searchContext.ItemValue, @Pjob_title_cd = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetParticipationRouteList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetParticipationRouteList(new { @Proute_control_str = searchContext.ItemValue, @Pmode = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetCoverLetterTemplateList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetCoverLetterTemplateList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetJobCategoryList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetJobCategoryList(new { }, message);
        }

        public List<AutoCompleteItem> GetRouteList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetRouteList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetOTSUserList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetOTSUserList(new { @Pdept_cd = searchContext.ItemValue, @Pjob_title_cd = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetStmtItemList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetStmtItemList(new { }, message);
        }

        public List<AutoCompleteItem> GetFilterList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetFilterList(new { }, message);
        }

        public List<AutoCompleteItem> GetContractGroupList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetContractGroupList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetRouteQueueStmtPeriodList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetRouteQueueStmtPeriodList(new { @Pcontract_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetParticipantStmtList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetParticipantStmtList(new { @group_id = searchContext.ItemData, @day_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetPaymentStatusList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPaymentStatusList(new { @Pstr = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetTVGuildList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTVGuildList(new { @Pstr = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetTVReportGroupList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "1")
            {
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetTVReportGroupList(new { @Pstr = searchContext.ItemData }, message);
                ProcessDefaultItem(ModelData, null, "All");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetTVReportGroupList(new { @Pstr = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetTVR2MGroupList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTVR2MGroupList(new { @Pstr = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetTVR2MList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTVR2MList(new { @Pr2m_group_cd = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetTalentDetailContractList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentDetailContractList(new { @Pproduct_id = searchContext.ItemData, @Pmode = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetTVR2MGroupListWithIndicator(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTVR2MGroupListWithIndicator(new { @Pcontract_version_id = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetTalentPayeeAdjustmentsList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentPayeeAdjustmentsList(new { @Ptalent_mfm_id = searchContext.ItemData, @Pproduct_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetAnalystList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetAnalystList(new { @Pstr = DBNull.Value }, message);
        }

        public List<AutoCompleteStrItem> GetCalcTypeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetCalcTypeList(new { @Pstr = DBNull.Value }, message);
        }

        public List<AutoCompleteItem> GetTalentList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentList(new { @Pproduct_id = searchContext.ItemValue, @Pcontract_version_id = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetTalentMenuList(ExceptionMessage message)
        {

            List<AutoCompleteStrItem> ModelData = new List<AutoCompleteStrItem>();
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "T", ItemData = "Talent Detail" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "R", ItemData = "Release-To-Markets" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "P", ItemData = "Payment Overrides" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "A", ItemData = "Talent Advance" });
            ModelData.Add(new AutoCompleteStrItem { ItemValue = "E", ItemData = "Advance Earned" });
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetInitiatedByList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "1")
            {
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetInitiatedByList(new { }, message);
                ProcessDefaultItem(ModelData, null, "ALL");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetInitiatedByList(new { }, message);
        }

        public List<AutoCompleteItem> GetTalentContractVersionList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentContractVersionList(new { @Pcontract_version_id = searchContext.ItemValue, @Pcontract_dt = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetTalentPayeeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentPayeeList(new { @Ptalent_mfm_id = Convert.ToInt32(searchContext.ItemData), @Pproduct_id = Convert.ToInt32(searchContext.ItemValue) }, message);
        }

        public List<AutoCompleteItem> GetTVProductList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTVProductList(new { @pproduct_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetGuildObligationMFMList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "1")
            {
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetGuildObligationMFMList(new { }, message);
                ProcessDefaultItem(ModelData, "ALL", "ALL");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetGuildObligationMFMList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetTaxLocationList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTaxLocationList(new { @Pprdid = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetTalentJobCategoryList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentJobCategoryList(new { @pcontract_version_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetTalentRoleList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentRoleList(new { @Pproduct_id = searchContext.ItemData, @Pguild_stk_role_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetTalentApplicationRoleList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentApplicationRoleList(new { @Pproduct_id = searchContext.ItemData, @Pguild_stk_role_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetWGAFlagsCommonCodeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetWGAFlagsCommonCodeList(new { @PCodetype = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetTalentR2MList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentR2MList(new { @Ptalent_mfm_id = searchContext.ItemValue, @considerTalentContractVersionOverride = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetPayeeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPayeeList(new { @Ptalent_stk_role_id = searchContext.ItemData, @pproduct_id = searchContext.ItemValue }, message);
        }
        public List<AutoCompleteStrItem> GetBatchRequestAnalystList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "1")
            {
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetBatchRequestAnalystList(new { }, message);
                ProcessDefaultItem(ModelData, null, "All");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetBatchRequestAnalystList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetR2mGroupList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetR2MGroupList(new { @Pcall_mode = searchContext.ItemValue }, message);
        }
        public List<AutoCompleteStrItem> GetMFMList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetMFMList(new { @Pmktind = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetRunTypeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "1")
            {
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetRunTypeList(new { @Pproduct_id = searchContext.ItemValue }, message);
                ProcessDefaultItem(ModelData, "0", "Select One (" + ModelData.Count + " Option(s))");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetRunTypeList(new { @Pproduct_id = searchContext.ItemValue }, message);
        }
        public List<AutoCompleteStrItem> GetMarketListRes(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "1")
            {
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetMarketListRes(new { }, message);
                ProcessDefaultItem(ModelData, null, "ALL");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetMarketListRes(new { }, message);
        }

        public List<AutoCompleteItem> GetFreeWindowOverrideList(ExceptionMessage message)
        {
            return _AutocompleteRepo.GetFreeWindowOverrideList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetAllocationExcludesList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetAllocationExcludesList(new { @pproduct_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetTVStatusList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTVStatusList(new { @Pstr = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetPymtOverrideR2MList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetPymtOverrideR2MList(new { @Ptalent_mfm_id = searchContext.ItemValue }, message);
            if (ModelData.Count == 0)
                ProcessDefaultItem(ModelData, "XXXX", "R2M not setup yet");
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetRuleTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetRuleTypeList(new { @Pcontract_version_id = searchContext.ItemValue }, message);
            if (ModelData.Count == 0)
                ProcessDefaultItem(ModelData, "XXXX", "Rules not setup yet");
            return ModelData;
        }

        public List<AutoCompleteItem> GetLevelList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetLevelList(new { @Pcontract_version_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetProductPayeeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetProductPayeeList(new { @product_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetTalentContractListWithCompleteDate(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetTalentContractListWithCompleteDate(new { @Pproduct_id = searchContext.ItemData, @Pmode = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetAnimationTerritoryList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetAnimationTerritoryList(new { @pterr_pct_template_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetRulesMinimumsMenuList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetRulesMinimumsMenuList(new { @pcontract_version_id = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetObligationRevenueItemList(ExceptionMessage message)
        {
            return _AutocompleteRepo.GetObligationRevenueItemList(new { }, message);
        }

        public List<AutoCompleteItem> GetObligationJobCategoryList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetObligationJobCategoryList(new { @pguild_stk_role_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetRulesMinimumsJobCategoryList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetRulesMinimumsJobCategoryList(new { @pguild_stk_role_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetContractVersionNameList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetContractVersionNameList(new { }, message);
        }

        public List<AutoCompleteItem> GetPriorContractVersionList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetPriorContractVersionList(new { @Pguild_stk_role_id = searchContext.ItemValue }, message);
            return (ModelData.OrderByDescending(fromDate => convertMMDDYYYYtoDate(fromDate.ItemData.Substring(fromDate.ItemData.Length - 21, 10).Split('/'))).ThenByDescending(toDate => convertMMDDYYYYtoDate(toDate.ItemData.Substring(toDate.ItemData.Length - 10, 10).Split('/'))).ThenBy(i => i.ItemData.Substring(0, i.ItemData.Length - 22).Trim()).ToList());
        }

        private DateTime convertMMDDYYYYtoDate(string[] arr)
        {
            return new DateTime(Convert.ToInt32(arr[2]), Convert.ToInt32(arr[0]), Convert.ToInt32(arr[1]));
        }

        public List<AutoCompleteItem> GetContractParentVersionList(int? ContractVersionId, int? GuildStkRoleId, int? ContractId, int? VersionNameId, string VersionEffectiveDate, string VersionExpirationDate, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetContractParentVersionList(new
            {
                @Pcontract_version_id = ContractVersionId,
                @Pguild_stk_role_id = GuildStkRoleId,
                @Pcontract_id = ContractId,
                @Pversion_name_id = VersionNameId,
                @Pversion_eff_dt = VersionEffectiveDate,
                @Pversion_exp_dt = VersionExpirationDate
            }, message);
        }

        public List<AutoCompleteItem> GetObligationReleaseMarketList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetObligationReleaseMarketList(new { @Pmfm_cd = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetObligationCalculationList(int StkRoleId, int MarketMatrixId, char CalcTypeCode, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetObligationCalculationList(new { @Pguild_stk_role_id = StkRoleId, @Pmarket_matrix_id = MarketMatrixId, @Pcalc_type_cd = CalcTypeCode }, message);
        }

        public List<AutoCompleteStrItem> GetPensionCodeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPensionCodeList(new { @pguild_stk_role_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetPayeeLookupList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPayeeLookupList(new { @PTalent_stk_id = searchContext.ItemData, @PTalent_stk_role_id = searchContext.ItemValue }, message);
        }
        public List<AutoCompleteStrItem> GetMarketGroupCodeListRes(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetMarketGroupCodeListRes(new { }, message);
        }
        public List<AutoCompleteStrItem> GetRecipientList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetRecipientList(new { }, message);
        }

        public List<AutoCompleteItem> GetContractGuildContractList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetContractGuildContractList(new { @Pproduct_id = searchContext.ItemValue, @Pguild_stk_role_id = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetERAProductTypeList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            if (searchContext.Sort == "1")
            {
                List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetERAProductTypeList(new { }, message);
                ProcessDefaultItem(ModelData, null, "All");
                return ModelData;
            }
            else
                return _AutocompleteRepo.GetERAProductTypeList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetMPMNumberList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetMPMNumberList(new { @PCount = searchContext.ItemValue, @PSearchText = searchContext.ItemData.Replace("'", "''") }, message);
        }

        public List<AutoCompleteStrItem> GetFamilyTitleList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetFamilyTitleList(new { @PCount = searchContext.ItemValue, @PSearchText = searchContext.ItemData.Replace("'", "''") }, message);
        }

        public List<AutoCompleteStrItem> GetIssueTitleList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetIssueTitleList(new { @PCount = searchContext.ItemValue, @PSearchText = searchContext.ItemData.Replace("'", "''"), @PfamilyProduct_id = DBNull.Value, @PproductProduct_id = DBNull.Value }, message);
        }

        public List<AutoCompleteStrItem> GetPPCNumberList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPPCNumberList(new { @PCount = searchContext.ItemValue, @PSearchText = searchContext.ItemData.Replace("'", "''") }, message);
        }

        public List<AutoCompleteStrItem> GetResidualUsersList(AutoCompleteStrItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetResidualUsersList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetUPDNumberList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetUPDNumberList(new { @pproduct_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetProductNumberList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetProductNumberList(new { @pproduct_id = searchContext.ItemValue, @series_ind = searchContext.ItemData }, message);
        }

        public List<AutoCompleteStrItem> GetReportTextList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            List<AutoCompleteStrItem> ModelData = _AutocompleteRepo.GetReportTextList(new { }, message);
            var data = ModelData.FindAll(d => d.ItemData.ToUpper().Equals("SOME TEXT"));
            if (data.Count > 0)
            {
                ModelData.RemoveAll(d => d.ItemData.ToUpper().Equals("SOME TEXT"));
                ModelData.InsertRange(0, data);
            }

            data = ModelData.FindAll(d => d.ItemData.ToUpper().Contains("PARAMOUNT"));
            if (data.Count > 0)
            {
                ModelData.RemoveAll(d => d.ItemData.ToUpper().Contains("PARAMOUNT"));
                ModelData.InsertRange(0, data);
            }
            return ModelData;
        }

        public List<AutoCompleteItem> GetAvailabilityPlatformList(AutoCompleteItem seartchContext, ExceptionMessage message)
        {
            List<AutoCompleteItem> ModelData = _AutocompleteRepo.GetAvailabilityPlatformList(new { }, message);
            if (seartchContext.SortOrder == "1")
            {
                ModelData = ModelData.OrderBy(o => o.ItemData).ToList();
            }
            return ModelData;
        }

        public List<AutoCompleteStrItem> GetAvailabilityR2MList(ExceptionMessage message)
        {
            return _AutocompleteRepo.GetAvailabilityR2MList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetRunR2MList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetRunR2MList(new { @Pmktind = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteStrItem> GetObligationTemplateZoneList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetObligationTemplateZoneList(new { @Pterr_template_id = searchContext.ItemValue }, message);
        }

        public List<AutoCompleteItem> GetActionList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetActionList(new { }, message);
        }

        public List<AutoCompleteItem> GetPaymentTypeList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPaymentTypeList(new { }, message);
        }

        public List<AutoCompleteItem> GetPaymentJobsStatusList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetPaymentJobsStatusList(new { }, message);
        }

        public List<AutoCompleteItem> GetASRRulesList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetASRRulesList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetASRContractGroupList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetASRContractGroupList(new { @Pcontract_grp_desc = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetASRContractGroupParticipantList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetASRContractGroupParticipantList(new { @Pgroup_id = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetASRJobStatusList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetASRJobStatusList(new { }, message);
        }

        public List<AutoCompleteStrItem> GetOPSCProductList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetOPSCProductList(new { @Pproduct_name = searchContext.ItemData }, message);
        }

        public List<AutoCompleteItem> GetOPSCOwnerList(AutoCompleteItem searchContext, ExceptionMessage message)
        {
            return _AutocompleteRepo.GetOPSCOwnerList(new { }, message);
        }
    }
}