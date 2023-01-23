using BusinessLayer.Common;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Common
{
    [Route("api/[controller]")]
    public class AutocompleteController : BaseController
    {
        private readonly IBLAutocomplete _BLLogicClass;

        public AutocompleteController(IBLAutocomplete blAutoComplete)
        {
            _BLLogicClass = blAutoComplete;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetApplicationList()
        {
            var message = new ExceptionMessage("Enter GetApplicationList");
            AutoCompleteItem searchcontext = new AutoCompleteItem();
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.SearchAutocomplete(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetRoleList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.SearchRoleAutocomplete(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSystemCodeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.SearchSystemCodeAutocomplete(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetReportList()
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.SearchReportAutocomplete(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSystemCodeNetList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.SearchSystemCodeNetAutoComplete(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSystemCodesList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetSystemCodesList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMktR2MList()
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.SearchMktR2MList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMktCodeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.SearchMktCodeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetReassignContractList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter SecurityUser Contracts");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetReassignContractList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteComplexItem> GetProductLocationTaxList(AutoCompleteComplexItem searchcontext)
        {
            var message = new ExceptionMessage("Enter Product Location");
            List<AutoCompleteComplexItem> results = new List<AutoCompleteComplexItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetProductLocationTaxList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public MainViewModel<AutoCompleteItem> GetProductTitleList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter Get Product Title List");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            if (SessionNotValid())
                return new MainViewModel<AutoCompleteItem>(results, SessionExpired(message));
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLLogicClass.GetProductTitleList(searchcontext, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
                return new MainViewModel<AutoCompleteItem>(results, message);
            }
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetMktSystemCodeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetMktSystemCodeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetStakeHolderOnHoldAddressList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetStakeHolderOnHoldAddressList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractPayeeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetContractPayeeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetGLLocationList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GL Item");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetGLLocationList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetGLSourceList()
        {
            var message = new ExceptionMessage("Enter GL Source");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetGLSourceList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetWindowNameTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GL Item");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetWindowNameTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetExpressionFunctionList()
        {
            var message = new ExceptionMessage("Enter Expression Function Item");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetExpressionFunctionList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetExpressionOperatorList()
        {
            var message = new ExceptionMessage("Enter Expression Function Item");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetExpressionOperatorList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTerritoryTypeLangList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter Expression Function Item");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTerritoryTypeLangList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteComplexItem> GetStakeHolderOnHoldReleaseDates(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteComplexItem> results = new List<AutoCompleteComplexItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetStakeHolderOnHoldReleaseDates(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTerritoryGroupList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetTerritoryGroupList");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTerritoryGroupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSystemCalendarSourceCodes(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetSystemCalendarSourceCodes");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetSystemCalendarSourceCodes(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSystemFrequencySourceCodes(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetSystemFrequencySourceCodes");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetSystemFrequencySourceCodes(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTableColumnNames(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetTableColumnNames");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTableColumnNames(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetActivityList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter Activity Item");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetActivityList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetUserList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GL Item");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetUserList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMarketGroupList(AutoCompleteStrItem searchcontext)
        {
            ExceptionMessage message = new ExceptionMessage("EnterMarketGroupController.GetMarketGroupList");
            List<AutoCompleteStrItem> results = null;
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetMarketGroupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetGLCodeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetGLCodeList");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetGLCodeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMktR2MListDescription(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetMktR2MListDescription");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetMktR2MListDescription(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMktR2MListCode(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetMktR2MListCode");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetMktR2MListCode(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSystemCodeListCommonCode(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetSystemCodeListCommonCode");
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetSystemCodeListCommonCode(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetDaysIntervalList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetDaysIntervalList");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetDaysIntervalList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteComplexItem> GetComplexSystemCodeList(AutoCompleteComplexItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetComplexSystemCodeList");
            List<AutoCompleteComplexItem> results = new List<AutoCompleteComplexItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetComplexSystemCodeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSystemSourceCodes(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetSystemSourceCodes");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetSystemSourceCodes(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetCalcMasterR2MSourceList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetCalcMasterR2MSourceList");
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetCalcMasterR2MSourceList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetPreviousPeriodsList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetPreviousPeriodsList");
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetPreviousPeriodsList();
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTemplateTerritoryList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetTempTerritoryList");
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetTemplateTerritoryList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSuspendedSourceCodeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetSuspendedSourceCodeList");
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSuspendedSourceCodeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSuspendedScheduleDateList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetSuspendedScheduleDateList");
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSuspendedScheduleDateList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSuspendedScheduleDateTimeList(string sourceCode, string indicator, string scheduleId)
        {
            var message = new ExceptionMessage("Enter GetSuspendedScheduleDateTimeList");
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSuspendedScheduleDateTimeList(sourceCode, indicator, scheduleId, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSuspendedSortList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetSuspendedSortList");
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSuspendedSortList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetFeederSystemSourceCodes(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetFeederSystemSourceCodes(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSystemSourceCodesDescription(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter Autocomplete - GetSystemSourceCodesDescription");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetSystemSourceCodesDescription(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSystemSourceCodesFeeder(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter Autocomplete -GetSystemSourceCodesFeeder");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetSystemSourceCodesFeeder(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetCalcMasterSourcePriorPeriod(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter Get Calc Master Source Prior Period");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetCalcMasterSourcePriorPeriod(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }
        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetFeederSystemList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter Get Feeder System List");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetFeederSystemList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetDataStagingConsoleUserList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetDataStagingConsoleUserList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetRevenueExpenseSortTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetRevenueExpenseSortTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetProductCategoryTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetProductCategoryTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRevenueExpenseSourceCodeTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetRevenueExpenseSourceCode(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteComplexItem> GetRevenueExpenseScheduleDateList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetRevenueExpenseScheduleDate(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteComplexItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteComplexItem> GetRevenueExpenseScheduleDateTimeList(string sourceCode, int dayId, int scheduleId)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetRevenueExpenseScheduleDateTime(sourceCode, dayId, scheduleId, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteComplexItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetDataOriginSourceCodeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetDataOriginSourceCodeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteComplexItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMarketGlCodeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetMarketGlCodeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetDistributionChannelList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetDistributionChannelList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteComplexItem> GetCriteriaTypeList(AutoCompleteComplexItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetCriteriaTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteComplexItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetProductTypeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetProductTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSystemNumericId(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSystemNumericId(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRevenueExpenseLevelList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetRevenueExpenseLevelList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetLicenseSortTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetLicenseSortTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetLicenseSourceList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetLicenseSourceList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTableIndicatorTypeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetTableIndicatorTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetDataOriginSourceTypeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetDataOriginSource");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetDataOriginSource(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTitleSeriesSelectionTypeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetDataOriginSource");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTitleSeriesSelectionTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetDataStagingSourceCodesTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                searchcontext.SortOrder = BusinessUtilities.DataStagingRequestStatus;
                return _BLLogicClass.GetDataStagingSourceCodesTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetDataStagingConsoleActionList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                searchcontext.ItemValue = message.UserIdentity.UserApplicationRoleId;
                return _BLLogicClass.GetDataStagingConsoleActionList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetDataStagingConsoleRequestStatusList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetDataStagingConsoleStatusList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTempDataStagingUploadSourceCode(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetTempDataStagingUploadSourceCode(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSortTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GetSortTypeList");
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSortTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSortTableLicenceContractSortTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSortTableLicenceContractSortTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetHVMarketTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetMktSystemCodeList(searchcontext, message, true);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMappingTablesTerritoryTypeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetMappingTablesTerritoryTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetPymtSignatureList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPymtSignatureList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetFeeTemplateList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetFeeTemplateList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTempStatementList(int? contractId, string flag, int? statementcategoryCode, string fixedRollingIndicator)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTempStatementList(contractId, flag, statementcategoryCode, fixedRollingIndicator, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractAndObligationList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetContractAndObligationList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteComplexItem> GetSetupAdjustmentsDayDateList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSetupAdjustmentsDayDateList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteComplexItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetStmtConversionProductList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetStmtConversionProductList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetExistingStmtList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetExistingStmtList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetCommentsReasonList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetCommentsReasonList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractGroupDepartmentList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetContractGroupDepartmentList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractExhibList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetContractExhibList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteComplexItem> GetStmtTriggerList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetStmtTriggerList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteComplexItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetLikeStmtList(string groupid, string stmtid, string limitind, string exhibitstmtid)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetLikeStmtList(groupid, stmtid, limitind, exhibitstmtid, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetProductHeadingList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetProductHeadingList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractLikeContractList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetContractLikeContractList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractTerritoryList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetContractTerritoryList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSapGlAccountList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSapGlAccountList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetWgaFlagsList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetWgaFlagsList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractstakeholderList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetContractstakeholderList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }


        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetMarketSystemCodeDescriptionList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetMarketSystemCodeDescriptionList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetBreakStmtList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetBreakStmtList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetPlusTimesList()
        {
            var message = new ExceptionMessage("Enter Plus Times List");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPlusTimesList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetPaymentDeliveryList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetPaymentDeliveryList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetWorkStateList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetWorkStateList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetParticipaintPayeeEmailList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetParticipaintPayeeEmailList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetEventList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetEventList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetParticipaintContractGroupProductList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetParticipaintContractGroupProductList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetDisplayTitlesLevelList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetDisplayTitlesLevelList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetPresentationTemplateList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetPresentationTemplateList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetRollupToList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetRollupToList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSameTermAsList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetSameTermAsList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTemplateList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetTemplateList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetProMgrQueuePeriod(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results= _BLLogicClass.GetProMgrQueuePeriod(searchcontext, message);
                results=  results.OrderByDescending(x => DateTime.Parse(x.ItemData)).ToList();
                return results;
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>(); ;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetProMgrQueueStatus(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetProMgrQueueStatus(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetDateOperatorList()
        {
            var message = new ExceptionMessage("Enter Date Operator List");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetDateOperatorList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetProductGroupList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetProductGroupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetFinancialSourcesList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetFinancialSourcesList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetLabelList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetLabelList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetSelectionList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetSelectionList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }


        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetAssignProductSeasonList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetAssignProductSeasonList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMaxOperatorList()
        {
            var message = new ExceptionMessage("Enter Max Operator List");
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetMaxOperatorList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetInterestRateFreqList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetInterestRateFreqList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetScheduleAList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetScheduleAList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTerrRegionList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTerrRegionList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetGuildList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetGuildList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetObligationIdList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetObligationIdList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetStmtColumnList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetStmtColumnList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetEndingAsOfList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetEndingAsOfList();
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetStmtItemUpdateContractList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetStmtItemUpdateContractList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetProMgrQueueHistStatus(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetProMgrQueueHistStatus(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetStmtAdjustmentProductList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.StmtAdjustmentProductList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetStmtAdjustmentR2MList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.StmtAdjustmentR2MList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteComplexItem> GetStmtAdjustmentDataOriginList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteComplexItem> results = new List<AutoCompleteComplexItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.StmtAdjustmentDataOriginList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetStmtThirdPartDetail(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetStmtThirdPartDetail(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetPriorityStatustList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPriorityStatustList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRegionList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRegionList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetSalesCategoryList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetSalesCategoryList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetStatementList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetStatementList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetPrintStmtContractGroupList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPrintStmtContractGroupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRouteQueueSortOrder(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRouteQueueSortOrder(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetEmailStatusList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetEmailStatusList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetWeekdaysList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetWeekdaysList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetOrdinalNumberList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetOrdinalNumberList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetRecurringTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetRecurringTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetParticipationUserList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetParticipationUserList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetParticipationRouteList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetParticipationRouteList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetCoverLetterTemplateList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetCoverLetterTemplateList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetStmtItemList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetStmtItemList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetJobCategoryList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetJobCategoryList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetRouteList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRouteList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetOTSUserList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetOTSUserList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetFilterList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetFilterList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractGroupList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetContractGroupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRouteQueueStmtPeriodList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRouteQueueStmtPeriodList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetParticipantStmtList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetParticipantStmtList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetPaymentStatusList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPaymentStatusList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTVGuildList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTVGuildList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTVReportGroupList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTVReportGroupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTVR2MGroupList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTVR2MGroupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTVR2MList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTVR2MList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTalentDetailContractList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentDetailContractList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTVR2MGroupListWithIndicator(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTVR2MGroupListWithIndicator(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTalentPayeeAdjustmentsList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentPayeeAdjustmentsList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetAnalystList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetAnalystList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetCalcTypeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetCalcTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTalentMenuList()
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentMenuList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTalentList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetInitiatedByList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetInitiatedByList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTalentContractVersionList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentContractVersionList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTalentPayeeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentPayeeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTVProductList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTVProductList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetGuildObligationMFMList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetGuildObligationMFMList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTaxLocationList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTaxLocationList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTalentJobCategoryList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentJobCategoryList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTalentRoleList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentRoleList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTalentApplicationRoleList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentApplicationRoleList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetWGAFlagsCommonCodeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetWGAFlagsCommonCodeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTalentR2MList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetTalentR2MList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteStrItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetPayeeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                SetUserIdentity(message);
                return _BLLogicClass.GetPayeeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return new List<AutoCompleteItem>();
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetBatchRequestAnalystList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetBatchRequestAnalystList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetR2MGroupList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetR2mGroupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMFMList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetMFMList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRunTypeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRunTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetFreeWindowOverrideList()
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetFreeWindowOverrideList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetAllocationExcludesList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetAllocationExcludesList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetTVStatusList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTVStatusList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMarketListRes(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetMarketListRes(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetPymtOverrideR2MList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPymtOverrideR2MList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRuleTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRuleTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetLevelList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetLevelList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetTalentContractListWithCompleteDate(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetTalentContractListWithCompleteDate(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetProductPayeeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetProductPayeeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetAnimationTerritoryList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetAnimationTerritoryList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRulesMinimumsMenuList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRulesMinimumsMenuList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetObligationRevenueItemList()
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetObligationRevenueItemList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetObligationJobCategoryList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetObligationJobCategoryList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetRulesMinimumsJobCategoryList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRulesMinimumsJobCategoryList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractVersionNameList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetContractVersionNameList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetPriorContractVersionList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPriorContractVersionList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractParentVersionList(int? ContractVersionId, int? GuildStkRoleId, int? ContractId, int? VersionNameId, string VersionEffectiveDate, string VersionExpirationDate)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetContractParentVersionList(ContractVersionId, GuildStkRoleId, ContractId, VersionNameId, VersionEffectiveDate, VersionExpirationDate, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetObligationReleaseMarketList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetObligationReleaseMarketList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetObligationCalculationList(int StkRoleId, int MarketMatrixId, char CalcTypeCode)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetObligationCalculationList(StkRoleId, MarketMatrixId, CalcTypeCode, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetPensionCodeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPensionCodeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetPayeeLookupList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPayeeLookupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetMarketGroupCodeListRes(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetMarketGroupCodeListRes(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRecipientList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRecipientList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetContractGuildContractList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetContractGuildContractList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetERAProductTypeList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetERAProductTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public MainViewModel<AutoCompleteStrItem> GetMPMNumberList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            if (SessionNotValid())
                return new MainViewModel<AutoCompleteStrItem>(results, SessionExpired(message));
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLLogicClass.GetMPMNumberList(searchcontext, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
                return new MainViewModel<AutoCompleteStrItem>(results, message);
            }
        }

        [HttpGet("[action]")]
        public MainViewModel<AutoCompleteStrItem> GetFamilyTitleList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            if (SessionNotValid())
                return new MainViewModel<AutoCompleteStrItem>(results, SessionExpired(message));
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLLogicClass.GetFamilyTitleList(searchcontext, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
                return new MainViewModel<AutoCompleteStrItem>(results, message);
            }
        }

        [HttpGet("[action]")]
        public MainViewModel<AutoCompleteStrItem> GetIssueTitleList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            if (SessionNotValid())
                return new MainViewModel<AutoCompleteStrItem>(results, SessionExpired(message));
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLLogicClass.GetIssueTitleList(searchcontext, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
                return new MainViewModel<AutoCompleteStrItem>(results, message);
            }
        }

        [HttpGet("[action]")]
        public MainViewModel<AutoCompleteStrItem> GetPPCNumberList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            if (SessionNotValid())
                return new MainViewModel<AutoCompleteStrItem>(results, SessionExpired(message));
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLLogicClass.GetPPCNumberList(searchcontext, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
                return new MainViewModel<AutoCompleteStrItem>(results, message);
            }
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetResidualUsersList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetResidualUsersList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetUPDNumberList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetUPDNumberList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetProductNumberList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetProductNumberList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetReportTextList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetReportTextList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetAvailabilityPlatformList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetAvailabilityPlatformList(searchcontext,message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetAvailabilityR2MList(AutoCompleteStrItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetAvailabilityR2MList(message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetRunR2MList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetRunR2MList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetObligationTemplateZoneList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetObligationTemplateZoneList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetActionList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetActionList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetPaymentTypeList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPaymentTypeList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetPaymentJobsStatusList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();
            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetPaymentJobsStatusList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetASRRulesList(AutoCompleteItem searchcontext)
        {
             var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();

            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetASRRulesList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }


        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetASRContractGroupList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();

            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetASRContractGroupList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetASRContractGroupParticipantList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();

            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetASRContractGroupParticipantList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetASRJobStatusList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();

            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetASRJobStatusList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteStrItem> GetOPSCProductList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteStrItem> results = new List<AutoCompleteStrItem>();

            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetOPSCProductList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }

        [HttpGet("[action]")]
        public IEnumerable<AutoCompleteItem> GetOPSCOwnerList(AutoCompleteItem searchcontext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<AutoCompleteItem> results = new List<AutoCompleteItem>();

            try
            {
                SetUserIdentity(message);
                results = _BLLogicClass.GetOPSCOwnerList(searchcontext, message);
            }
            catch (Exception ex)
            {
                LogBaseControllerMessage(ex, message);
            }
            return results;
        }
    }
}