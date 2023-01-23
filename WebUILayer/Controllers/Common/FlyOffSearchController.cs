using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessLayer.Participations.Interfaces;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.CommonEntity;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using WebUILayer.Controllers.Common;


namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class FlyOffSearchController : BaseController
    {
        private readonly IBLSecurityUser _BLLogicClass;
        private readonly IBLContractGroup _BLContractGroup;
        private readonly IBLContract _BLContract;
        private readonly IBLStakeHolder _BLStakeHolder;
        private readonly IBLCodesGLItem _BLCodesLogicClass;
        private readonly IBLSecurityWindow _BLSecurityWindow;
        private readonly IBLCalendar _BLCalendar;
        private readonly IBLFinancialTblsTerritoryCodes _BLFinancialTblsTerritoryCodes;
        private readonly IBLSchedulingCalcMasterGLCode _BLSchedulingCalcMasterGLCode;
        private List<FinancialTblsTerritoryCodesBase> objExportToExcelData;
        private readonly IBLTempDataStagingRevenueExpense _BLTempDataStagingRevenueExpense;
        private readonly IBLSchedulingSourceStatus _BLSchedulingSourceStatus;
        private readonly IBLFinancialGLCodes _BLFinancialGLCodes;
        private readonly IBLSourceTablesLicense _BLSourceTablesLicense;
        private readonly IBLSetupStmtSearch _BLSetupStmtSearch;
        private readonly IBLTerritoryList _BLTerritoryList;
        private readonly IBLEventCode _BLEventCode;
        private readonly IBLSetupTempTerrTemplateMgmtTerritory _BLSetupTempTerrTemplateMgmtTerritory;
        private readonly IBLSetupTempTerrTemplateMgmt _BLSetupTempTerrTemplateMgmt;
        private readonly IBLDeliveryManager _BLDeliveryManager;
        private readonly IBLPictureAnalysisProductReport _BLPictureAnalysisProductReport;
        private readonly IBLQueueUsage _BLQueueUsage;
        private IBLSharedServices _BLSharedServices;
        public FlyOffSearchController(IBLSecurityUser blSecurityUser, IBLCodesGLItem blCodesGLItem, IBLContractGroup blContractGroup, IBLStakeHolder blStakeHolder, IBLContract blContract, IBLSecurityWindow bLSecurityWindow, IBLFinancialTblsTerritoryCodes blFinancialTblsTerritoryCodes, IBLCalendar blCalendar, IBLSchedulingCalcMasterGLCode blSchedulingCalcMasterGLCode, IBLTempDataStagingRevenueExpense blTempDataStagingRevenueExpense, IBLFinancialGLCodes blFinancialGLCodes, IBLSchedulingSourceStatus bLSchedulingSourceStatus, IBLSourceTablesLicense bLSourceTablesLicense, IBLSetupStmtSearch BLSetupStmtSearch, IBLTerritoryList BLTerritoryList, IBLEventCode BLEventCode, IBLSetupTempTerrTemplateMgmtTerritory BLSetupTempTerrTemplateMgmtTerritory, IBLSetupTempTerrTemplateMgmt BLSetupTempTerrTemplateMgmt, IBLDeliveryManager BLDeliveryManager, IBLPictureAnalysisProductReport BLPictureAnalysisProductReport, IBLQueueUsage BLQueueUsage)
        {
            _BLLogicClass = blSecurityUser;
            _BLContractGroup = blContractGroup;
            _BLContract = blContract;
            _BLStakeHolder = blStakeHolder;
            _BLLogicClass = blSecurityUser;
            _BLCodesLogicClass = blCodesGLItem;
            _BLCalendar = blCalendar;
            _BLSecurityWindow = bLSecurityWindow;
            _BLFinancialTblsTerritoryCodes = blFinancialTblsTerritoryCodes;
            _BLSchedulingCalcMasterGLCode = blSchedulingCalcMasterGLCode;
            _BLTempDataStagingRevenueExpense = blTempDataStagingRevenueExpense;
            _BLSchedulingSourceStatus = bLSchedulingSourceStatus;
            _BLFinancialGLCodes = blFinancialGLCodes;
            _BLSourceTablesLicense = bLSourceTablesLicense;
            _BLSetupStmtSearch = BLSetupStmtSearch;
            _BLTerritoryList = BLTerritoryList;
            _BLEventCode = BLEventCode;
            _BLSetupTempTerrTemplateMgmtTerritory = BLSetupTempTerrTemplateMgmtTerritory;
            _BLSetupTempTerrTemplateMgmt = BLSetupTempTerrTemplateMgmt;
            _BLDeliveryManager = BLDeliveryManager;
            _BLPictureAnalysisProductReport = BLPictureAnalysisProductReport;
            _BLQueueUsage = BLQueueUsage;
        }

        public IBLSharedServices GetSharedServicesObject()
        {
            if (_BLSharedServices != null)
                return _BLSharedServices;
            else
                return (_BLSharedServices = new BLSharedServices());
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<SecurityUserEntity> SearchSupervisor(SecurityUserEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<SecurityUserEntity> results = null;
            var searchContextList = new List<SearchContextEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLLogicClass.SearchSecurityUserSupervisor(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<SecurityUserEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<ContractGroupEntity> SearchContractGroup(ContractGroupEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<ContractGroupEntity> results = null;
            var searchContextList = new List<ContractGroupEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                if (String.IsNullOrEmpty(SearchContext.ContractGroupName))
                {
                    message.Fail();
                    message.LastMessage = "Please enter the Contract Group Name";
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = GenericSessionErrorMsg;
                    return new MainViewModel<ContractGroupEntity>(message);
                }
                try
                {
                    SetUserIdentity(message);
                    results = _BLContractGroup.SearchContractGroup(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<ContractGroupEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<ContractEntity> SearchContract(ContractEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter Contract GridSearch");
            List<ContractEntity> results = null;
            var searchContextList = new List<ContractEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                if ((SearchContext.StakeHolderRoleId ?? 0) == 0 && String.IsNullOrEmpty(SearchContext.ContractGroupName))
                {
                    message.Fail();
                    message.LastMessage = "Please select Contract Group or Stakeholder";
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Please select Contract Group or Stakeholder";
                    return new MainViewModel<ContractEntity>(message);
                }
                try
                {
                    SetUserIdentity(message);
                    results = _BLContract.SearchContract(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<ContractEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<StakeHolderEntity> SearchStakeHolder(StakeHolderEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter StakeHolder GridSearch");
            List<StakeHolderEntity> results = null;
            var searchContextList = new List<StakeHolderEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLStakeHolder.SearchStakeHolder(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<StakeHolderEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<CodesGLItemEntity> SearchGLItem(CodesGLItemEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<CodesGLItemEntity> results = null;
            var searchContextList = new List<CodesGLItemEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLCodesLogicClass.SearchCodesGLItem(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<CodesGLItemEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<FinancialTblsTerritoryCodesEntity> SearchTerritoryCodes(FinancialTblsTerritoryCodesEntity SearchContext)
        {
            List<FinancialTblsTerritoryCodesEntity> objData = null;
            List<FinancialTblsTerritoryCodesEntity> objOutData = null;
            List<FinancialTblsTreeView> objTreeviewData = new List<FinancialTblsTreeView>();
            objExportToExcelData = new List<FinancialTblsTerritoryCodesBase>();
            var message = new ExceptionMessage("Enter GridSearch");
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                SetUserIdentity(message);
                if (SearchContext.CalledFromFlyOff == "Residuals")
                {
                    if (SearchContext.RootTerritory.ToUpper() == "LISTALL")
                    {
                        objOutData = GetSharedServicesObject().TerritorySearchRes(SearchContext, message);
                        return new MainViewModel<FinancialTblsTerritoryCodesEntity>(objOutData, message);
                    }
                    else
                        objData = GetSharedServicesObject().TerritorySearchRes(SearchContext, message);
                }
                else
                    objData = _BLFinancialTblsTerritoryCodes.GetFinancialTblsTerritoryTreeList(SearchContext, message);
                UpdateNodeParentPath(objData);
                int depth = objData.Count > 0 ? objData.Max(o => o.LevelNo) : 0;
                foreach (FinancialTblsTerritoryCodesBase p in objData.Where(o => o.LevelNo == 1))
                {
                    FinancialTblsTreeView parentItem = new FinancialTblsTreeView();
                    parentItem.TerritoryId = p.TerritoryId.Trim();
                    parentItem.TerritoryParentId = p.TerritoryParentId.Trim();
                    parentItem.TerritoryName = p.TerritoryName;
                    parentItem.LevelNo = p.LevelNo;
                    parentItem.TerritoryTypeCode = p.TerritoryTypeCode;
                    parentItem.NodeFullPath = p.NodeFullPath;
                    parentItem.ShortName = p.ShortName;
                    objExportToExcelData.Add(new FinancialTblsTerritoryCodesBase
                    {
                        LanguageCode = p.LanguageCode,
                        RootTerritory = p.RootTerritory,
                        ShortName = p.ShortName,
                        TerritoryName = p.TerritoryName,
                        TerritoryParentId = p.TerritoryParentId,
                        TerritoryTypeCode = p.TerritoryTypeCode
                        ,
                        TerritoryId = p.TerritoryId
                    });
                    GetChildGLItems(2, parentItem, objData, depth);
                    objTreeviewData.Add(parentItem);
                }
                objOutData = new List<FinancialTblsTerritoryCodesEntity>();
                objOutData.Add(new FinancialTblsTerritoryCodesEntity { TreeViewData = objTreeviewData, ExportToExelData = objExportToExcelData });

            }
            return new MainViewModel<FinancialTblsTerritoryCodesEntity>(objOutData, message);

        }

        private void UpdateNodeParentPath(List<FinancialTblsTerritoryCodesEntity> objMasterData)
        {
            foreach (FinancialTblsTerritoryCodesEntity p in objMasterData)
            {
                GetNodeFullPath(p, objMasterData);
            }
        }

        private void GetNodeFullPath(FinancialTblsTerritoryCodesEntity p, List<FinancialTblsTerritoryCodesEntity> objMasterData)
        {
            string nodeId = p.TerritoryId;
            int i = objMasterData.Count - 1;
            for (; i >= 0; i--)
            {
                if (objMasterData[i].TerritoryId == nodeId)
                {
                    p.NodeFullPath.Add(objMasterData[i].TerritoryId.Trim());
                    nodeId = objMasterData[i].TerritoryParentId;
                }
            }
            p.NodeFullPath.Reverse();

        }

        private List<FinancialTblsTreeView> GetChildGLItems(int level, FinancialTblsTreeView parent, List<FinancialTblsTerritoryCodesEntity> objMasterData, int depth)
        {
            List<FinancialTblsTreeView> objdata = new List<FinancialTblsTreeView>();
            List<FinancialTblsTerritoryCodesEntity> childrens = objMasterData.Where(o => o.TerritoryParentId.Trim() == parent.TerritoryId.Trim() && o.LevelNo == level).ToList();
            if (childrens != null && childrens.Count > 0)
            {
                foreach (FinancialTblsTerritoryCodesEntity child in childrens)
                {
                    FinancialTblsTreeView ItemTree = new FinancialTblsTreeView();
                    ItemTree.TerritoryParentId = child.TerritoryParentId.Trim();
                    ItemTree.TerritoryId = child.TerritoryId.Trim();
                    ItemTree.TerritoryName = child.TerritoryName;
                    ItemTree.LevelNo = child.LevelNo;
                    ItemTree.TerritoryTypeCode = child.TerritoryTypeCode;
                    ItemTree.NodeFullPath = child.NodeFullPath;
                    ItemTree.ShortName = child.ShortName.Trim() + " (" + child.TerritoryId + ")";
                    objExportToExcelData.Add(new FinancialTblsTerritoryCodesBase
                    {
                        LanguageCode = child.LanguageCode,
                        RootTerritory = child.RootTerritory,
                        ShortName = child.ShortName,
                        TerritoryName = child.TerritoryName,
                        TerritoryParentId = child.TerritoryParentId,
                        TerritoryTypeCode = child.TerritoryTypeCode,
                        TerritoryId = child.TerritoryId
                    });
                    if (level < depth)
                        GetChildGLItems(level + 1, ItemTree, objMasterData, depth);

                    parent.ChildItem.Add(ItemTree);
                }
            }
            else if (level < depth)
            {
                GetChildGLItems(level + 1, parent, objMasterData, depth);
            }
            return objdata;
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<FinancialTblsTerritoryCodesEntity> SearchTerritoryCodesDetail(FinancialTblsTerritoryCodesEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            FinancialTblsTerritoryCodesEntity results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                var searchContextList = new List<FinancialTblsTerritoryCodesEntity>();
                try
                {
                    SetUserIdentity(message);
                    results = _BLFinancialTblsTerritoryCodes.GetFinancialTblsTerritoryDetail(SearchContext, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<FinancialTblsTerritoryCodesEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<SecurityWindowEntity> GetSecurityWindowList(SecurityWindowEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<SecurityWindowEntity> results = null;
            var searchContextList = new List<CodesGLItemEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLSecurityWindow.SearchSecurityWindow(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<SecurityWindowEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<CalendarEntity> SearchCalendarDetails(CalendarEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<CalendarEntity> results = null;
            var searchContextList = new List<CalendarEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {

                try
                {
                    SetUserIdentity(message);
                    results = _BLCalendar.GetCalendarDetails(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<CalendarEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<SchedulingCalcMasterGLCodeEntity> SearchGLItemDataStaging(SchedulingCalcMasterGLCodeEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter SearchGLItemDataStaging flyoff controller");
            List<SchedulingCalcMasterGLCodeEntity> results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLSchedulingCalcMasterGLCode.GetSchedulingCalcMasterGLCodeDetailforAddRepository(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<SchedulingCalcMasterGLCodeEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<RevenueExpenseProductSearchEntity> SearchRevenueExpenseProductType(RevenueExpenseProductSearchEntity searchContext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<RevenueExpenseProductSearchEntity> results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLTempDataStagingRevenueExpense.SearchRevenueExpenseProductType(searchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<RevenueExpenseProductSearchEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<SourceTablesLicenseEntity> SearchRevenueExpenseLicenseDetails(LicenseSearchEntity searchContext)
        {
            var message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            List<SourceTablesLicenseEntity> results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLSourceTablesLicense.GetRecordList(new SourceTablesLicenseEntity { LicenseSourceCode = searchContext.LicenseSourceCode, StartLicenseCode = searchContext.StartLicenseCode, SortType = searchContext.SortType, Direction = "X" }, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<SourceTablesLicenseEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<DataSourceSearchEntity> SearchDataSource(DataSourceSearchEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<DataSourceSearchEntity> results = null;
            var searchContextList = new List<SearchContextEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLTempDataStagingRevenueExpense.GetRevenueExpenseDataSourceSearchList(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<DataSourceSearchEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<SchedulingSourceStatusEntity> GetSourceStatusDetail(SchedulingSourceStatusEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GridSearch");
            List<SchedulingSourceStatusEntity> results = null;
            var searchContextList = new List<SearchContextEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLSchedulingSourceStatus.GetSchedulingSourceStatusDetailItem(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<SchedulingSourceStatusEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<FinancialGLCodesEntity> GetFinancialGLSourceItem(FinancialGLCodesEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GetFinancialGLSourceItem");
            List<FinancialGLCodesEntity> results = null;
            var searchContextList = new List<SearchContextEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLFinancialGLCodes.GetFinancialGLCodesItem(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<FinancialGLCodesEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<RevenueExpenseProductSearchEntity> GetProductRevenueExpenseProductSeriesDetails(RevenueExpenseProductSearchEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GetProductRevenueExpenseProductSeriesDetails");
            RevenueExpenseProductSearchEntity results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLTempDataStagingRevenueExpense.GetProductSeriesDeatils(SearchContext, message);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<RevenueExpenseProductSearchEntity>(results, message);
        }

        void reBuildKeys<T>(List<T> list) where T : BaseEntity
        {
            if (list != null)
                for (int i = 0; i < list.Count; i++)
                    list[i].MyIndex = i;
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<StakeHolderCommonDetailEntity> GetStakeholderAddressList(StakeHolderCommonDetailEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter fly off GetStakeholderAddressList");
            List<StakeHolderCommonDetailEntity> results = null;
            var searchContextList = new List<StakeHolderCommonDetailEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLStakeHolder.GetStakeHolderAddressList(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<StakeHolderCommonDetailEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<BusinessModelEntities.ParticipationsEntities.SetupStmtSearchEntity> SearchStatement(BusinessModelEntities.ParticipationsEntities.SetupStmtSearchEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter SearchStatement");
            List<BusinessModelEntities.ParticipationsEntities.SetupStmtSearchEntity> results = null;
            var searchContextList = new List<BusinessModelEntities.ParticipationsEntities.SetupStmtSearchEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLSetupStmtSearch.GetRecordList(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<BusinessModelEntities.ParticipationsEntities.SetupStmtSearchEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<BusinessModelEntities.ParticipationsEntities.TerritoryListEntity> SearchTerritoryList(BusinessModelEntities.ParticipationsEntities.TerritoryListEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter TerritoryList ");
            List<BusinessModelEntities.ParticipationsEntities.TerritoryListEntity> results = null;
            var searchContextList = new List<BusinessModelEntities.ParticipationsEntities.TerritoryListEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLTerritoryList.GetRecordList(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<BusinessModelEntities.ParticipationsEntities.TerritoryListEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<BusinessModelEntities.ParticipationsEntities.EventCodeEntity> SearchEventCodeList(BusinessModelEntities.ParticipationsEntities.EventCodeEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter EventCodeList ");
            List<BusinessModelEntities.ParticipationsEntities.EventCodeEntity> results = null;
            var searchContextList = new List<BusinessModelEntities.ParticipationsEntities.EventCodeEntity>();
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLEventCode.GetRecordList(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<BusinessModelEntities.ParticipationsEntities.EventCodeEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<BusinessModelEntities.ParticipationsEntities.TerritoryShortEntity> SearchTemplateTerritoryList(BusinessModelEntities.ParticipationsEntities.TerritoryShortEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter TemplateTerritoryList ");
            List<BusinessModelEntities.ParticipationsEntities.TerritoryShortEntity> results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLSetupTempTerrTemplateMgmtTerritory.GetRecordList(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<BusinessModelEntities.ParticipationsEntities.TerritoryShortEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<BusinessModelEntities.ParticipationsEntities.SetupTempTerrTemplateMgmtEntity> SearchTemplateLayoutItemList(BusinessModelEntities.ParticipationsEntities.SetupTempTerrTemplateMgmtEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter SearchTemplateLayoutItemList ");
            List<BusinessModelEntities.ParticipationsEntities.SetupTempTerrTemplateMgmtEntity> results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLSetupTempTerrTemplateMgmt.GetRecordList(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<BusinessModelEntities.ParticipationsEntities.SetupTempTerrTemplateMgmtEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<BusinessModelEntities.ParticipationsEntities.PayeeSearchEntity> GetPayeeList(BusinessModelEntities.ParticipationsEntities.PayeeSearchEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter GetPayeeList");
            List<BusinessModelEntities.ParticipationsEntities.PayeeSearchEntity> results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLDeliveryManager.GetPayeeList(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<BusinessModelEntities.ParticipationsEntities.PayeeSearchEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<BusinessModelEntities.ParticipationsEntities.SelectionNumberSearchEntity> SelectionNumberSearch(BusinessModelEntities.ParticipationsEntities.SelectionNumberSearchEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter SelectionNumberList");
            List<BusinessModelEntities.ParticipationsEntities.SelectionNumberSearchEntity> results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLPictureAnalysisProductReport.SelectionNumberSearch(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<BusinessModelEntities.ParticipationsEntities.SelectionNumberSearchEntity>(results, message);
        }

        [HttpGet("[action]")]
        public virtual MainViewModel<BusinessModelEntities.ResidualsEntities.MarketSelectionEntity> MarketSelectionSearch(BusinessModelEntities.ResidualsEntities.MarketSelectionEntity SearchContext)
        {
            var message = new ExceptionMessage("Enter MarketSelectionList");
            List<BusinessModelEntities.ResidualsEntities.MarketSelectionEntity> results = null;
            if (SessionNotValid())
                SessionExpired(message);
            else
            {
                try
                {
                    SetUserIdentity(message);
                    results = _BLQueueUsage.MarketSelectionSearch(SearchContext, message);
                    reBuildKeys(results);
                }
                catch (Exception ex)
                {
                    LogBaseControllerMessage(ex, message);
                }
            }
            return new MainViewModel<BusinessModelEntities.ResidualsEntities.MarketSelectionEntity>(results, message);
        }
    }
}
