using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessLayer.SAPCodeBlockcheck;
using BusinessLayer.VMR_Web_Service;
using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.Interfaces;
using DataAccessLayer.Residuals.Repositories;
using ExceptionHandler;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.IO;
using System.Linq;
using System.Threading.Tasks;

namespace BusinessLayer.Residuals.BLClasses
{
    #region Process Monitor
    public class BLProcessMonitor : IBLProcessMonitor
    {
        private readonly IProcessMonitorRepository _ProcessMonitorRepo;
        private readonly IProcessMonitorDetailRepository _ProcessMonitorDetailRepo;

        public BLProcessMonitor
            (IProcessMonitorRepository ProcessMonitorRepo, IProcessMonitorDetailRepository ProcessMonitorDetailRepo)
        {
            _ProcessMonitorRepo = ProcessMonitorRepo;
            _ProcessMonitorDetailRepo = ProcessMonitorDetailRepo;

        }

        public List<ProcessMonitorTreeModel> GetRecordList(ProcessMonitorTreeModel searchContext, ExceptionMessage message)
        {
            List<ProcessMonitorTreeModel> objResultData = _ProcessMonitorRepo.GetSPData(SetSaveSearchParams('T', searchContext, null), message).EntityList;

            return objResultData;
        }

        public ProcessMonitorEntity GetRecordDetailList(ProcessMonitorEntity searchContext, ExceptionMessage message)
        {
            ProcessMonitorEntity ModelData = new ProcessMonitorEntity();
            ModelData.ProcessMonitorDetailGridModel = _ProcessMonitorDetailRepo.GetSPData(SetSaveSearchParams('G', null, searchContext), false, message).EntityList;
            if (searchContext.ViewType == "T")
                ModelData.ProcessMonitorDetailGridModel.ForEach(item => item.GuildStkRoleId = item.GuildStkRoleIdForTitle);
            return ModelData;
        }

        private object SetSaveSearchParams(char v, ProcessMonitorTreeModel searchTreeContext = null, ProcessMonitorEntity searchGridContext = null)
        {
            object objparams = new object();
            switch (v)
            {
                case 'T':
                    objparams = new
                    {
                        @Pcall_mode = searchTreeContext.CallMode,
                        @Ppreparer_str = searchTreeContext.PreparerString,
                        @Pstatus_str = searchTreeContext.StatusString,
                        @Prpt_group_str = searchTreeContext.ReportGroupString,
                        @Pguild_str = searchTreeContext.GuildString,
                        @Pcalc_type_str = searchTreeContext.CalcTypeString,
                        @Pr2m_group_cd_str = searchTreeContext.R2MGroupString,
                        @Pdate_from = searchTreeContext.FromDate,
                        @Pdate_to = searchTreeContext.ToDate,
                        @Pview_type = searchTreeContext.ViewType,
                        @Pproduct_id = searchTreeContext.ProductId,
                        @Pepisode_nbr = searchTreeContext.EpisodeNumber,
                        @pperiod_end = searchTreeContext.PeriodEndDate,
                        @preporting_date = searchTreeContext.ReportingDate,
                        @Pversion_id = searchTreeContext.VersionId,
                        @cache_id_in = searchTreeContext.CacheIdIn
                    };
                    break;

                case 'G':
                    objparams = new
                    {
                        @Pcall_mode = searchGridContext.CallMode,
                        @Ppreparer_str = searchGridContext.PreparerString,
                        @Pstatus_str = searchGridContext.StatusString,
                        @Prpt_group_str = searchGridContext.ReportGroupString,
                        @Pguild_str = searchGridContext.GuildString,
                        @Pcalc_type_str = searchGridContext.CalcTypeString,
                        @Pr2m_group_cd_str = searchGridContext.R2MGroupString,
                        @Pdate_from = searchGridContext.FromDate,
                        @Pdate_to = searchGridContext.ToDate,
                        @Pview_type = searchGridContext.ViewType,
                        @Pproduct_id = searchGridContext.ProductId,
                        @Pepisode_nbr = searchGridContext.EpisodeNumber,
                        @pperiod_end = searchGridContext.PeriodEndDate,
                        @preporting_date = searchGridContext.ReportingDate,
                        @Pversion_id = searchGridContext.VersionId,
                        @cache_id_in = searchGridContext.CacheIdIn
                    };
                    break;
                default:
                    break;
            }
            return objparams;
        }
    }

    public class BLProcessMonitorActions : IBLProcessMonitorActions
    {
        string[] productLst;
        private readonly IProcessMonitorProductResortRepository _ProcessMonitorProductResortRepo;
        private readonly IProcessMonitorValidateDriverRepository _ProcessMonitorValidateDriverRepo;
        private readonly IProcessMonitorRejectRepository _ProcessMonitorRejectRepo;
        private readonly IProcessMonitorDeferRepository _ProcessMonitorDeferRepo;
        private readonly IProcessMonitorUnDeferRepository _ProcessMonitorUnDeferRepo;
        private readonly IProcessMonitorApproveRepository _ProcessMonitorApproveRepo;
        private readonly IProcessMonitorReturnToPrepRepository _ProcessMonitorReturnToPrepRepo;
        private readonly IProcessMonitorCertifyRepository _ProcessMonitorCertifyRepo;
        private readonly IProcessMonitorReleaseRepository _ProcessMonitorReleaseRepo;
        private readonly IProcessMonitorCleanupRepository _ProcessMonitorCleanupRepo;
        private readonly IProcessMonitorValidateRepository _ProcessMonitorValidateRepo;
        private readonly IProcessMonitorValidateCleanupRepository _ProcessMonitorValidateCleanupRepo;
        private readonly IProcessMonitorGuildReportRepository _ProcessMonitorGuildReportRepo;
        private readonly IProcessMonitorMergeBatchRequestRepository _ProcessMonitorMergeBatchRequestRepo;
        private readonly IAutocompleteRepository _AutocompleteRepo;
        private readonly IProcessMonitorValidateNextDayRecordRepository _ProcessMonitorValidateNextDayRecordRepo;

        public BLProcessMonitorActions
            (IProcessMonitorProductResortRepository ProcessMonitorProductResortRepo,
            IProcessMonitorValidateDriverRepository ProcessMonitorValidateDriverRepo, IProcessMonitorRejectRepository ProcessMonitorRejectRepo,
            IProcessMonitorDeferRepository ProcessMonitorDeferRepo, IProcessMonitorUnDeferRepository ProcessMonitorUnDeferRepo,
            IProcessMonitorApproveRepository ProcessMonitorApproveRepo, IProcessMonitorReturnToPrepRepository ProcessMonitorReturnToPrepRepo,
            IProcessMonitorCertifyRepository ProcessMonitorCertifyRepo, IProcessMonitorReleaseRepository ProcessMonitorReleaseRepo,
            IProcessMonitorCleanupRepository ProcessMonitorCleanupRepo, IProcessMonitorValidateRepository ProcessMonitorValidateRepo,
            IProcessMonitorValidateCleanupRepository ProcessMonitorValidateCleanupRepo, IProcessMonitorGuildReportRepository ProcessMonitorGuildReportRepo,
            IProcessMonitorMergeBatchRequestRepository ProcessMonitorMergeBatchRequestRepo, IAutocompleteRepository AutocompleteRepo,
            IProcessMonitorValidateNextDayRecordRepository ProcessMonitorValidateNextDayRecordRepo)
        {
            _ProcessMonitorProductResortRepo = ProcessMonitorProductResortRepo;
            _ProcessMonitorValidateDriverRepo = ProcessMonitorValidateDriverRepo;
            _ProcessMonitorRejectRepo = ProcessMonitorRejectRepo;
            _ProcessMonitorDeferRepo = ProcessMonitorDeferRepo;
            _ProcessMonitorUnDeferRepo = ProcessMonitorUnDeferRepo;
            _ProcessMonitorApproveRepo = ProcessMonitorApproveRepo;
            _ProcessMonitorReturnToPrepRepo = ProcessMonitorReturnToPrepRepo;
            _ProcessMonitorCertifyRepo = ProcessMonitorCertifyRepo;
            _ProcessMonitorReleaseRepo = ProcessMonitorReleaseRepo;
            _ProcessMonitorCleanupRepo = ProcessMonitorCleanupRepo;
            _ProcessMonitorValidateRepo = ProcessMonitorValidateRepo;
            _ProcessMonitorValidateCleanupRepo = ProcessMonitorValidateCleanupRepo;
            _ProcessMonitorGuildReportRepo = ProcessMonitorGuildReportRepo;
            _ProcessMonitorMergeBatchRequestRepo = ProcessMonitorMergeBatchRequestRepo;
            _AutocompleteRepo = AutocompleteRepo;
            _ProcessMonitorValidateNextDayRecordRepo = ProcessMonitorValidateNextDayRecordRepo;
        }

        public List<ProcessMonitorActionGridModel> GetRecordList(ProcessMonitorActionEntity searchContext, ExceptionMessage message)
        {
            List<ProcessMonitorActionGridModel> objResultData = new List<ProcessMonitorActionGridModel>();
            if (searchContext.CalledFrom == "Validate" || searchContext.CalledFrom.Contains("Batch Files"))
            {
                string PPSoftFileName = ConfigurationManager.AppSettings["PARTPPSOFTFileName"];
                if (GetStatusNextDayQueueExists(message))
                {
                    if (FileExist(PPSoftFileName, searchContext.ProcessMode))
                    {
                        message.Fail();
                        message.LastUserMessage = "A payment file for Peoplesoft already exists in the Outbox folder, please wait until that file is processed by Payroll.";
                    }
                    else
                    {
                        List<ProcessMonitorValidateDriverEnitiy> driverList = GetValidateDriverList(searchContext, message);
                        if (searchContext.CalledMode == "online")
                            processValidateItem(driverList, searchContext.ViewType, searchContext.SeqNo, searchContext.ReleaseDate, message, objResultData);
                        else 
                        {
                            if (searchContext.SeqNo == 30)
                                message.LastUserMessage = "Offline Validation request submitted. Results will be e-mailed.";
                            else
                                message.LastUserMessage = "Offline Create Files request submitted. Results will be e-mailed.";
                        }
                    }
                }
                else
                {
                    message.Fail();
                    message.LastUserMessage = "A payment file for Peoplesoft already submitted for next day activity.";
                }
            }
            else if (searchContext.CalledFrom == "MERGE_GUILD_REPORT" || searchContext.CalledFrom == "MERGE_GUILD_TOTALS")
            {
                productLst = new string[25];
                productLst = BusinessUtilities.SplitString(searchContext.ProductStr, 8000, 25, "|");
                productLst = productLst.Select(Item => Item == "" ? null : Item).ToArray();
                ProcessMergePaymentReport(productLst, searchContext.CalledFrom, searchContext.ReportingGroup, message);
            }
            else
            {
                List<ProcessMonitorProductResortEnitiy> productList = GetProductResortlList(searchContext, message);
                processItem(productList, searchContext.ViewType, searchContext.SeqNo, searchContext.ReleaseDate, message, objResultData, searchContext.CalledMode);
            }

            return objResultData;
        }

        private bool FileExist(string PPSoftFileName, int processMode)
        {
            if (File.Exists(PPSoftFileName) && (processMode == 1 || processMode == 3))
                return true;
            else
                return false;
        }

        public void MergeInFinalList(List<ProcessMonitorActionGridModel> actionResultList, List<ProcessMonitorActionGridModel> objResultData)
        {
            foreach (var item in actionResultList)
            {
                objResultData.Add(item);
            }
        }

        public List<ProcessMonitorProductResortEnitiy> GetProductResortlList(ProcessMonitorActionEntity searchContext, ExceptionMessage message)
        {
            productLst = new string[25];
            productLst = BusinessUtilities.SplitString(searchContext.ProductStr, 8000, 25, "|");
            productLst = productLst.Select(Item => Item == "" ? null : Item).ToArray();
            List<ProcessMonitorProductResortEnitiy> objProductList = _ProcessMonitorProductResortRepo.GetSPData(SetSaveSearchParams('P', searchContext), false, message).EntityList;
            return objProductList;
        }

        public List<ProcessMonitorValidateDriverEnitiy> GetValidateDriverList(ProcessMonitorActionEntity searchContext, ExceptionMessage message)
        {
            productLst = new string[25];
            productLst = BusinessUtilities.SplitString(searchContext.ProductStr.Substring(0, searchContext.ProductStr.LastIndexOf("|")), 8000, 25, "|");
            productLst = productLst.Select(Item => Item == "" ? null : Item).ToArray();
            List<ProcessMonitorValidateDriverEnitiy> objDriverList = _ProcessMonitorValidateDriverRepo.GetSPData(SetSaveSearchParams('V', searchContext), false, message).EntityList;
            return objDriverList;
        }

        private object SetSaveSearchParams(char v, ProcessMonitorActionEntity searchContext = null)
        {
            switch (v)
            {
                case 'P':
                    {
                        return new
                        {
                            @product_str1 = productLst[0],
                            @product_str2 = productLst[1],
                            @product_str3 = productLst[2],
                            @product_str4 = productLst[3],
                            @product_str5 = productLst[4],
                            @product_str6 = productLst[5],
                            @product_str7 = productLst[6],
                            @product_str8 = productLst[7],
                            @product_str9 = productLst[8],
                            @product_str10 = productLst[9],
                            @product_str11 = productLst[10],
                            @product_str12 = productLst[11],
                            @product_str13 = productLst[12],
                            @product_str14 = productLst[13],
                            @product_str15 = productLst[14],
                            @product_str16 = productLst[15],
                            @product_str17 = productLst[16],
                            @product_str18 = productLst[17],
                            @product_str19 = productLst[18],
                            @product_str20 = productLst[19],
                            @product_str21 = productLst[20],
                            @product_str22 = productLst[21],
                            @product_str23 = productLst[22],
                            @product_str24 = productLst[23],
                            @product_str25 = productLst[24],
                        };
                    }
                case 'V':
                    {
                        return new
                        {
                            @Pcall_mode = searchContext.CalledMode,
                            @Pcreate_files = searchContext.SeqNo == 30 ? "createfiles" : "validateonly",
                            @Pprocess_mode_ind = searchContext.ProcessMode,
                            @Preport_url = searchContext.ReportURL,
                            @product_str1 = productLst[0],
                            @product_str2 = productLst[1],
                            @product_str3 = productLst[2],
                            @product_str4 = productLst[3],
                            @product_str5 = productLst[4],
                            @product_str6 = productLst[5],
                            @product_str7 = productLst[6],
                            @product_str8 = productLst[7],
                            @product_str9 = productLst[8],
                            @product_str10 = productLst[9],
                            @product_str11 = productLst[10],
                            @product_str12 = productLst[11],
                            @product_str13 = productLst[12],
                            @product_str14 = productLst[13],
                            @product_str15 = productLst[14],
                            @product_str16 = productLst[15],
                            @product_str17 = productLst[16],
                            @product_str18 = productLst[17],
                            @product_str19 = productLst[18],
                            @product_str20 = productLst[19],
                            @product_str21 = productLst[20],
                            @product_str22 = productLst[21],
                            @product_str23 = productLst[22],
                            @product_str24 = productLst[23],
                            @product_str25 = productLst[24],
                            @resProcessType = searchContext.CalledFrom == "Batch Files - Next Day" ? "1" : "0"
                        };
                    }
                case 'S':
                    {
                        return new
                        {
                            @pproduct_str = productLst[0],
                            @pproduct_str2 = productLst[1],
                            @pproduct_str3 = productLst[2],
                            @pproduct_str4 = productLst[3],
                            @pproduct_str5 = productLst[4],
                            @pproduct_str6 = productLst[5],
                            @pproduct_str7 = productLst[6],
                            @pproduct_str8 = productLst[7],
                            @pproduct_str9 = productLst[8],
                            @pproduct_str10 = productLst[9],
                            @pproduct_str11 = productLst[10],
                            @pproduct_str12 = productLst[11],
                            @pproduct_str13 = productLst[12],
                            @pproduct_str14 = productLst[13],
                            @pproduct_str15 = productLst[14],
                            @pproduct_str16 = productLst[15],
                            @pproduct_str17 = productLst[16],
                            @pproduct_str18 = productLst[17],
                            @pproduct_str19 = productLst[18],
                            @pproduct_str20 = productLst[19],
                            @pproduct_str21 = productLst[20],
                            @pproduct_str22 = productLst[21],
                            @pproduct_str23 = productLst[22],
                            @pproduct_str24 = productLst[23],
                            @pproduct_str25 = productLst[24],
                            @pguild_ind = "1"
                        };
                    }
                case 'G':
                    {
                        return new
                        {
                            @pproduct_str = productLst[0],
                            @pproduct_str2 = productLst[1],
                            @pproduct_str3 = productLst[2],
                            @pproduct_str4 = productLst[3],
                            @pproduct_str5 = productLst[4],
                            @pproduct_str6 = productLst[5],
                            @pproduct_str7 = productLst[6],
                            @pproduct_str8 = productLst[7],
                            @pproduct_str9 = productLst[8],
                            @pproduct_str10 = productLst[9],
                            @pproduct_str11 = productLst[10],
                            @pproduct_str12 = productLst[11],
                            @pproduct_str13 = productLst[12],
                            @pproduct_str14 = productLst[13],
                            @pproduct_str15 = productLst[14],
                            @pproduct_str16 = productLst[15],
                            @pproduct_str17 = productLst[16],
                            @pproduct_str18 = productLst[17],
                            @pproduct_str19 = productLst[18],
                            @pproduct_str20 = productLst[19],
                            @pproduct_str21 = productLst[20],
                            @pproduct_str22 = productLst[21],
                            @pproduct_str23 = productLst[22],
                            @pproduct_str24 = productLst[23],
                            @pproduct_str25 = productLst[24],
                            @pguild_ind = "0"
                        };
                    }
                default:
                    {
                        return new { };
                    }
            }
        }

        private void processItem(List<ProcessMonitorProductResortEnitiy> productList, string viewType, int SeqNo, string releaseDate, ExceptionMessage message, List<ProcessMonitorActionGridModel> objResultData, string callMode)
        {
            string[,] hybrid = new string[10000, 5];
            string[,] usageHybridMix;
            string productId, guildString, dayId, runId, runNbr, versionId, productGuildString, reportingDate, skipRow;
            string r2mGroupCodeString;
            string atleastOneRowAdded, prevProductId, currRowHybrid;
            int usageHybridCounter, hybridCounter, dayIdReportGroupCounter;

            hybridCounter = 0;
            usageHybridCounter = 0;
            atleastOneRowAdded = "N";
            prevProductId = "";
            currRowHybrid = "";
            productGuildString = "";
            usageHybridMix = new string[10000, 3];
            ArrayList hybridProd = new ArrayList();
            bool atLeastOneHybrid = false;
            char usageHybridMixInd = 'N';

            for (int li = 0; li < hybrid.GetLength(0); li++)
            {
                hybrid[li, 0] = "";
                hybrid[li, 1] = "";
                hybrid[li, 2] = "";
                hybrid[li, 3] = "";
                hybrid[li, 4] = "";
            }

            for (int ki = 0; ki < usageHybridMix.GetLength(0); ki++)
            {
                usageHybridMix[ki, 0] = "";
                usageHybridMix[ki, 1] = "";
                usageHybridMix[ki, 2] = "";
            }

            for (int i = 0; i < productList.Count; i++)
            {
                try
                {
                    var item = productList[i];
                    skipRow = "N";
                    productId = item.ProductId;
                    guildString = item.GuildString.Replace('@', '~');
                    dayId = item.DayId;
                    runId = item.RunId;
                    runNbr = item.RunNbr;
                    versionId = item.VersionId;
                    reportingDate = item.ReportingDate;
                    dayIdReportGroupCounter = (int)item.DayIdReportGroupCounter;
                    r2mGroupCodeString = item.R2MGroupCodeString?.Replace('@', '~');
                    if (dayId?.Length > 0 && runNbr?.Length > 0 && (SeqNo == 8 || SeqNo == 18))
                    {
                        if (atleastOneRowAdded == "Y")
                        {
                            for (int k = 0; k < hybrid.GetLength(0); k++)
                            {
                                if (productId == hybrid[k, 0] && ((viewType == "T") || (guildString == hybrid[k, 1])) && dayId == hybrid[k, 2] && versionId == hybrid[k, 3])
                                    skipRow = "Y";
                                break;
                            }
                        }
                        hybrid[hybridCounter, 0] = productId;
                        if (viewType == "T")
                            hybrid[hybridCounter, 1] = "";
                        else
                            hybrid[hybridCounter, 1] = guildString;
                        hybrid[hybridCounter, 2] = dayId;
                        hybrid[hybridCounter, 3] = versionId;
                        hybrid[hybridCounter, 4] = runNbr;
                        atleastOneRowAdded = "Y";
                        hybridCounter = hybridCounter + 1;
                    }
                    if (skipRow == "N")
                    {
                        productGuildString = productGuildString + productId + "!";
                        productGuildString = productGuildString + guildString + "@";
                        productGuildString = productGuildString + dayId + "#";
                        productGuildString = productGuildString + runId + "$";
                        productGuildString = productGuildString + runNbr + "%";
                        if (SeqNo == 18)
                        {
                            productGuildString = productGuildString + versionId + "|";
                            productGuildString = productGuildString + reportingDate + "^";
                        }
                        else
                        {
                            productGuildString = productGuildString + versionId + "^";
                            productGuildString = productGuildString + r2mGroupCodeString + "|";
                        }
                    }
                    if (usageHybridMixInd == 'N' && SeqNo == 8)
                    {
                        if (prevProductId == productId)
                        {
                            if (dayId?.Length > 0 && runNbr?.Length > 0)
                                currRowHybrid = "Y";
                            else
                                currRowHybrid = "N";

                            for (int j = 0; j < usageHybridMix.GetLength(0); j++)
                            {
                                if (currRowHybrid == "Y" && usageHybridMix[j, 1]?.Trim().Length == 0 && usageHybridMix[j, 2]?.Trim().Length > 0)
                                {
                                    usageHybridMixInd = 'Y'; goto done;
                                }
                                else
                                {
                                    if (currRowHybrid == "N" && usageHybridMix[j, 1]?.Trim().Length > 0 && usageHybridMix[j, 2]?.Trim().Length > 0)
                                    {
                                        usageHybridMixInd = 'Y'; goto done;
                                    }
                                }
                            }
                        done:
                            usageHybridMix[usageHybridCounter, 0] = productId;
                            usageHybridMix[usageHybridCounter, 1] = dayId;
                            usageHybridMix[usageHybridCounter, 2] = runNbr;
                            usageHybridCounter = usageHybridCounter + 1;
                        }
                        else if ((i == 0) || (prevProductId != productId))
                        {
                            usageHybridCounter = 0;
                            usageHybridMix = new string[10000, 3];
                            usageHybridMix[0, 0] = productId;
                            usageHybridMix[0, 1] = dayId;
                            usageHybridMix[0, 2] = runNbr;
                            usageHybridCounter = usageHybridCounter + 1;
                            for (int ki = usageHybridCounter; ki < usageHybridMix.GetLength(0); ki++)
                            {
                                usageHybridMix[ki, 0] = "";
                                usageHybridMix[ki, 1] = "";
                                usageHybridMix[ki, 2] = "";
                            }
                        }
                        prevProductId = productId;
                    }

                    if (usageHybridMixInd == 'N' && SeqNo == 18)
                    {
                        if (dayId?.Length > 0 && runNbr?.Length > 0)
                        {
                            hybridProd.Add(productId);
                            atLeastOneHybrid = true;
                        }

                        if ((atLeastOneHybrid == true) && (productList.Count > 1))
                        {
                            foreach (string currProductId in hybridProd)
                            {
                                if (productId == currProductId)
                                {
                                    usageHybridMixInd = 'Y';
                                    break;
                                }
                            }
                        }
                        else if (dayIdReportGroupCounter != 1)
                        {
                            usageHybridMixInd = 'Y';
                            break;
                        }
                    }
                }
                catch (System.Exception)
                {

                    throw;
                }

            }
            if (usageHybridMixInd == 'Y' && SeqNo == 18)
            {
                message.Fail();
                message.LastUserMessage = "Reports for the selected markets cannot be displayed on a combined report. Please select the markets separately.";
            }
            else if (SeqNo == 18)
                buildGuildReport(SeqNo, productGuildString, releaseDate, message, objResultData);
            else
                buildScreen(SeqNo, productGuildString, releaseDate, message, objResultData, callMode);
        }

        private void buildGuildReport(int seqNo, string productGuildString, string releaseDate, ExceptionMessage message, List<ProcessMonitorActionGridModel> objResultData)
        {
            string[] arProducts, arGuilds, arDayids, arRunIds, arRuns, arVerIds, arRepDts, arTmp, arGld, arVer, arDay, arRepDt;
            string prodString, strDay, gldstr, hybridVal, hybridDay, runId = string.Empty;
            arGuilds = productGuildString.Split('@');
            arDayids = productGuildString.Split('#');
            arRunIds = productGuildString.Split('$');
            arRuns = productGuildString.Split('%');
            arProducts = (productGuildString + "^").Split('!');
            arVerIds = (productGuildString + "^").Split('|');
            arRepDts = (productGuildString + "^").Split('^');
            prodString = "";
            hybridVal = "";
            hybridDay = "";
            for (int arProdCtr = 0; arProdCtr <= arProducts.GetUpperBound(0); arProdCtr++)
            {
                if (arProdCtr == 0)
                    prodString += arProducts[arProdCtr];
                else
                    prodString += arProducts[arProdCtr].Split('^')[1];
                arTmp = arGuilds[arProdCtr].Split('~');

                for (int intGuildCtr = 0; intGuildCtr <= arTmp.GetUpperBound(0); intGuildCtr++)
                {
                    arGld = arTmp[intGuildCtr].Split('!');

                    if (arTmp[intGuildCtr].Split('!').GetUpperBound(0) > 0)
                        gldstr = "~" + arTmp[intGuildCtr].Split('!')[1];
                    else
                        gldstr = (arProdCtr == 0 ? arProducts[arProdCtr] : arProducts[arProdCtr].Split('^')[1]) + "~" + arTmp[intGuildCtr].Split('!')[0];

                    arVer = arVerIds[arProdCtr].Split('%');
                    arDay = arDayids[arProdCtr].Split('@');
                    arRepDt = arRepDts[arProdCtr].Split('|');

                    if (arVer.GetUpperBound(0) > 0)
                    {
                        if (arVer[0].Split('$').GetUpperBound(0) > 0)
                            hybridVal = arVer[0].Split('$')[1];
                        else
                            hybridVal = "";
                    }
                    if (hybridVal != "")
                    {
                        strDay = "";
                        if (arDay.GetUpperBound(0) != 0)
                            hybridDay = arDay[1];
                    }
                    else
                    {
                        if (arDay.GetUpperBound(0) == 0)
                            strDay = "";
                        else
                            strDay = arDay[1];
                    }

                    if (strDay.Trim() != "")
                    {
                        prodString = prodString + gldstr + "~" + arDay[1] + "~~" + arVer[1] + "~";
                    }
                    else
                    {
                        if (arRuns[arProdCtr].Split('$').GetUpperBound(0) > 0)
                        {
                            if (arRunIds[arProdCtr].Split('#').GetUpperBound(0) != 0)
                                runId = arRunIds[arProdCtr].Split('#')[1];
                            prodString = prodString + gldstr + "~" + hybridDay + "~" + arRuns[arProdCtr].Split('$')[1] + "~" + arVer[1] + "~" + arRepDt[1] + '~' + runId;
                        }
                    }
                    prodString = prodString + "|";
                }
            }
            productLst = new string[25];
            for (int i = 0; i < 25; i++)
            {
                if (prodString.Length > 8000)
                {
                    productLst[i] = prodString.Substring(0, 8000).Substring(0, prodString.Substring(0, 8000).LastIndexOf('|') - 1);
                    prodString = prodString.Substring(prodString.Substring(0, 8000).LastIndexOf('|') + 1);
                }
                else if (prodString.Length < 8000 && prodString != "")
                {
                    if (prodString.LastIndexOf('|') != -1)
                        productLst[i] = prodString.Substring(0, prodString.LastIndexOf('|') - 1);
                    else
                        productLst[i] = prodString;
                }
                else
                    productLst[i] = null;
            }

            message.PrimaryKey = getSelText(_AutocompleteRepo.GetGuildList(new { }, message), _ProcessMonitorGuildReportRepo.GetSPData(SetSaveSearchParams('S'), false, message).EntityList);
            MergeInFinalList(_ProcessMonitorGuildReportRepo.GetSPData(SetSaveSearchParams('G'), false, message).EntityList, objResultData);
        }

        private void processValidateItem(List<ProcessMonitorValidateDriverEnitiy> driverList, string viewType, int SeqNo, string releaseDate, ExceptionMessage message, List<ProcessMonitorActionGridModel> objResultData)
        {

            ZZE139_CODEBLOCK_CHECKClient client = new ZZE139_CODEBLOCK_CHECKClient("ZZE139_CODEBLOCK_CHECK_SOAP12");
            Zze139CodeblockCheckResponse response = new Zze139CodeblockCheckResponse();
            Boolean success = new Boolean();
            Zze139CodeblockCheck check = new Zze139CodeblockCheck();
            Zse139Log[] cbLogs = new Zse139Log[1];
            check.EPpcLog = cbLogs;

            VMR_Service vmrService = new VMR_Service();
            DataSet vmrDS = new DataSet();
            DataTable vmrDT = new DataTable();

            if (driverList.Count > 500)
            {
                message.LastUserMessage = "Too many rows selected for Online Validation. Please select fewer rows or use Offline Validation.";
                message.Fail();
            }
            else if (driverList.Count > 0)
            {
                for (int i = 0; i < driverList.Count; i++)
                {
                    var item = driverList[i];
                    check.ISourcesys = "PAR";
                    check.ISrcCcode = item.SAPCompCode == null ? "" : item.SAPCompCode;
                    check.ISrcFormat = item.SAPFormat;
                    check.ISrcAccount = item.SAPGLAccount;
                    check.ISrcMarket = item.SAPMarket;
                    check.ISrcMpmprd = item.SAPMPM;
                    check.ISrcTerritory = item.SAPTerritory;
                    check.ISrcIntord = item.SAPIntlOrd;
                    check.ISrcWbs = "";
                    check.ISrcCostcenter = "";
                    check.ISrcFilmdimn = "";
                    check.ISrcSetnr = "";
                    check.ISrcMpmiss = "";
                    check.ISrcPpc = "";
                    check.ISrcMedia = "";
                    check.ISrcLocation = "";
                    check.ISrcMfcdoc = "";
                    //check.ISrcMfcitm = "";// unable to find it but avilable in old application
                    //check.ISrcRefyr = "";  // unable to find it but avilable in old application
                    string errMsg = string.Empty;
                    string validationMsg = string.Empty;
                    int errCnt;
                    errCnt = cleanupValidationResults(item, errMsg, message);
                    if (item.TransType == "PR80")
                    {
                        string sourceSapCompanyCode = "1002";
                        vmrDS = vmrService.VendorPortalValidationWebService(sourceSapCompanyCode, item.VendorId);
                        vmrDT = vmrDS.Tables[0];

                        if (vmrDT.Rows.Count > 0)
                        {
                            if (vmrDT.Rows[0][1].ToString().Trim() == "No errors")
                                errMsg = "Vendor Validation Successful";
                            else
                                errMsg = vmrDT.Rows[0][1].ToString() + "; ";
                            errCnt = logValidationResults(item, errMsg, message);
                        }
                    }

                    response = client.Zze139CodeblockCheck(check);
                    success = !Array.Exists(response.EPpcLog, z => z.Zzmsgtyp.Equals("E"));
                    foreach (Zse139Log itm in response.EPpcLog)
                    {
                        if (itm.Zzmsgtxt.Trim() == "Validation Successful")
                        {
                            validationMsg = "SAP Validation Successful";
                            errMsg = errMsg + validationMsg + "; ";
                        }
                        else
                        {
                            validationMsg = itm.Zzmsgtxt;
                            errMsg = errMsg + validationMsg + "; ";
                        }
                        errCnt = logValidationResults(item, validationMsg, message);
                    }
                    objResultData.Add(new ProcessMonitorActionGridModel
                    {
                        SAPCompCode = item.SAPCompCode,
                        SAPFormat = item.SAPFormat,
                        SAPGLAcct = item.SAPGLAccount,
                        SAPMarket = item.SAPMarket,
                        SAPMPM = item.SAPMPM,
                        SAPTerritory = item.SAPTerritory,
                        SAPInternalOrder = item.SAPIntlOrd,
                        VendorId = item.VendorId,
                        ErrorMessage = errMsg,
                        MyIndex = i
                    });
                }
                DeleteProcessId(driverList[0], message);
            }
            else
            {
                message.LastUserMessage = "Nothing to validate/process.  Verify payment transactions.";
                message.Fail();
            }
        }

        private int cleanupValidationResults(ProcessMonitorValidateDriverEnitiy updateEntity, string errMsg, ExceptionMessage message)
        {
            try
            {
                MainViewModel<ProcessMonitorActionGridModel> UpdateEntity = _ProcessMonitorCleanupRepo.SaveUpdateDeleteSPData(new
                {
                    @sap_comp_cd = updateEntity.SAPCompCode.ToDatabaseValue(),
                    @sap_format = updateEntity.SAPFormat.ToDatabaseValue(),
                    @sap_gl_acct = updateEntity.SAPGLAccount.ToDatabaseValue(),
                    @sap_market = updateEntity.SAPMarket.ToDatabaseValue(),
                    @sap_mpm = updateEntity.SAPMPM.ToDatabaseValue(),
                    @sap_territory = updateEntity.SAPTerritory.ToDatabaseValue(),
                    @sap_intl_ord = updateEntity.SAPIntlOrd.ToDatabaseValue(),
                    @vendor_id = updateEntity.VendorId.ToDatabaseValue()
                }, new ExceptionMessage { UserIdentity = message.UserIdentity });
            }
            catch { }
            return 0;
        }

        protected int logValidationResults(ProcessMonitorValidateDriverEnitiy updateEntity, string errMsg, ExceptionMessage message)
        {
            try
            {
                MainViewModel<ProcessMonitorActionGridModel> UpdateEntity = _ProcessMonitorValidateRepo.SaveUpdateDeleteSPData(new
                {
                    @process_id = updateEntity.ProcessId,
                    @sap_comp_cd = updateEntity.SAPCompCode.ToDatabaseValue(),
                    @sap_format = updateEntity.SAPFormat.ToDatabaseValue(),
                    @sap_gl_acct = updateEntity.SAPGLAccount.ToDatabaseValue(),
                    @sap_market = updateEntity.SAPMarket.ToDatabaseValue(),
                    @sap_mpm = updateEntity.SAPMPM.ToDatabaseValue(),
                    @sap_territory = updateEntity.SAPTerritory.ToDatabaseValue(),
                    @sap_intl_ord = updateEntity.SAPIntlOrd.ToDatabaseValue(),
                    @vendor_id = updateEntity.VendorId.ToDatabaseValue(),
                    @messages = errMsg
                }, new ExceptionMessage { UserIdentity = message.UserIdentity });
            }
            catch { }
            return 1;
        }

        protected void DeleteProcessId(ProcessMonitorValidateDriverEnitiy updateEntity, ExceptionMessage message)
        {
            MainViewModel<ProcessMonitorActionGridModel> UpdateEntity = _ProcessMonitorValidateCleanupRepo.SaveUpdateDeleteSPData(new
            {
                @process_id = updateEntity.ProcessId,
                @sap_comp_cd = updateEntity.SAPCompCode.ToDatabaseValue(),
                @sap_format = updateEntity.SAPFormat.ToDatabaseValue(),
                @sap_gl_acct = updateEntity.SAPGLAccount.ToDatabaseValue(),
                @sap_market = updateEntity.SAPMarket.ToDatabaseValue(),
                @sap_mpm = updateEntity.SAPMPM.ToDatabaseValue(),
                @sap_territory = updateEntity.SAPTerritory.ToDatabaseValue(),
                @sap_intl_ord = updateEntity.SAPIntlOrd.ToDatabaseValue(),
                @vendor_id = updateEntity.VendorId.ToDatabaseValue()
            }, message);
        }

        private void buildScreen(int SeqNo, string productGuildString, string releaseDate, ExceptionMessage message, List<ProcessMonitorActionGridModel> objResultData, string callMode)
        {
            object objparams = new object();
            List<object> lstRelease = null;
            if (SeqNo == 14)
                lstRelease = new List<object>();
            while (productGuildString.Trim().Length > 0)
            {
                int exclmPos, atPos, hashPos, dollarPos, percentPos, pipePos, caretPos;
                string productIdVal, guildStringVal, dayIdVal, runIdVal, runNbrVal, versionIdVal;
                string r2mGroupStringVal;
                pipePos = productGuildString.IndexOf('|');
                string str = productGuildString.Substring(0, pipePos);
                if (pipePos < productGuildString.Trim().Length)
                    productGuildString = productGuildString.Substring(pipePos + 1);
                else
                    productGuildString = "";

                exclmPos = str.IndexOf('!');
                atPos = str.IndexOf('@');
                hashPos = str.IndexOf('#');
                dollarPos = str.IndexOf('$');
                percentPos = str.IndexOf('%');
                caretPos = str.IndexOf('^');

                productIdVal = str.Substring(0, exclmPos);
                guildStringVal = str.Substring(exclmPos + 1, atPos - (exclmPos + 1));
                dayIdVal = str.Substring(atPos + 1, hashPos - (atPos + 1));
                runIdVal = str.Substring(hashPos + 1, dollarPos - (hashPos + 1));
                runNbrVal = str.Substring(dollarPos + 1, percentPos - (dollarPos + 1));
                versionIdVal = str.Substring(percentPos + 1, caretPos - (percentPos + 1));
                r2mGroupStringVal = str.Substring(caretPos + 1, pipePos - (caretPos + 1));

                if (SeqNo == 14)
                {
                    objparams = new
                    {
                        @Pproduct_id = productIdVal,
                        @Pguild_str = guildStringVal,
                        @Pday_id = dayIdVal == "" ? null : dayIdVal,
                        @Prun_id = runIdVal == "" ? null : runIdVal,
                        @Prun_nbr = runNbrVal == "" ? null : runNbrVal,
                        @Pversion_id = versionIdVal,
                        @Prelease_dt = releaseDate,
                        @Pcall_mode = callMode,
                        @Pr2m_group_cd_str = r2mGroupStringVal
                    };
                }
                else
                {
                    objparams = new
                    {
                        @Pproduct_id = productIdVal,
                        @Pguild_str = guildStringVal,
                        @Pday_id = dayIdVal == "" ? null : dayIdVal,
                        @Prun_id = runIdVal == "" ? null : runIdVal,
                        @Prun_nbr = runNbrVal == "" ? null : runNbrVal,
                        @Pversion_id = versionIdVal,
                        @Pr2m_group_cd_str = r2mGroupStringVal
                    };

                }

                switch (SeqNo)
                {
                    case 8:
                        MergeInFinalList(_ProcessMonitorRejectRepo.GetSPData(objparams, message).EntityList, objResultData);
                        break;
                    case 10:
                        MergeInFinalList(_ProcessMonitorDeferRepo.GetSPData(objparams, message).EntityList, objResultData);
                        break;
                    case 11:
                        MergeInFinalList(_ProcessMonitorUnDeferRepo.GetSPData(objparams, message).EntityList, objResultData);
                        break;
                    case 12:
                        MergeInFinalList(_ProcessMonitorApproveRepo.GetSPData(objparams, message).EntityList, objResultData);
                        break;
                    case 13:
                        MergeInFinalList(_ProcessMonitorReturnToPrepRepo.GetSPData(objparams, message).EntityList, objResultData);
                        break;
                    case 16:
                        MergeInFinalList(_ProcessMonitorCertifyRepo.GetSPData(objparams, message).EntityList, objResultData);
                        break;
                    case 14:
                        lstRelease.Add(objparams);
                        break;
                }
            }
            if (lstRelease != null && lstRelease.Count > 0)
            {
                var data = new object[lstRelease.Count];
                Parallel.ForEach(lstRelease, new ParallelOptions { MaxDegreeOfParallelism = 1 }, (lstReleaseObjparams, stat, index) =>
                {
                    IProcessMonitorReleaseRepository ProcessMonitorReleaseRepo = new ProcessMonitorReleaseRepository();
                    data[index] = _ProcessMonitorReleaseRepo.GetSPData(lstReleaseObjparams, message).EntityList;
                });

                for (int i = 0; i < lstRelease.Count; i++)
                {
                    MergeInFinalList((List<ProcessMonitorActionGridModel>)data[i], objResultData);
                }
                data = null;
            }
        }

        private string getSelText(List<AutoCompleteItem> guildList, List<ProcessMonitorActionGridModel> selectedGuilds)
        {
            string strTemp = "";
            for (int i = 0; i < guildList.Count; i++)
            {
                for (int j = 0; j < selectedGuilds.Count; j++)
                {
                    if (guildList[i].ItemValue == selectedGuilds[j].GuildStkRoleId)
                        strTemp += guildList[i].ItemValue + "~";
                }
            }
            return strTemp;
        }

        private void ProcessMergePaymentReport(string[] productList, string requestType, string reportingGroup, ExceptionMessage message)
        {
            DataTable dt = new DataTable();
            dt.Columns.Add("product_id", typeof(int));
            dt.Columns.Add("guild", typeof(int));
            dt.Columns.Add("day_id", typeof(int));
            dt.Columns.Add("run_id", typeof(int));
            dt.Columns.Add("run_nbr", typeof(int));
            dt.Columns.Add("version_id", typeof(int));
            dt.Columns.Add("reporting_date", typeof(DateTime));
            dt.Columns.Add("reporting_group", typeof(string));
            for (int i = 0; i < productList.Length; i++)
            {
                var item = productList[i];
                if (item != null)
                {
                    string selectedProducts = item.Trim('\'');

                    if (!string.IsNullOrEmpty(selectedProducts))
                    {
                        string[] pipeSplit = selectedProducts.Split('|');

                        foreach (string pipeSeperated in pipeSplit)
                        {
                            string selectedProd = pipeSeperated;

                            if (!string.IsNullOrEmpty(selectedProd))
                            {
                                string[] tildeSplit = selectedProd.Split('~');
                                int? product_id = null;
                                int? guild = null;
                                int? day_id = null;
                                int? run_id = null;
                                int? run_nbr = null;
                                int? version_id = null;
                                DateTime? reporting_date = null;
                                if (!string.IsNullOrEmpty(tildeSplit[0]))
                                    product_id = Convert.ToInt32(tildeSplit[0]);
                                if (!string.IsNullOrEmpty(tildeSplit[1]))
                                    guild = Convert.ToInt32(tildeSplit[1]);
                                if (!string.IsNullOrEmpty(tildeSplit[2]))
                                    day_id = Convert.ToInt32(tildeSplit[2]);
                                if (!string.IsNullOrEmpty(tildeSplit[3]))
                                    run_id = Convert.ToInt32(tildeSplit[3]);
                                if (!string.IsNullOrEmpty(tildeSplit[4]))
                                    run_nbr = Convert.ToInt32(tildeSplit[4]);
                                if (!string.IsNullOrEmpty(tildeSplit[5]))
                                    version_id = Convert.ToInt32(tildeSplit[5]);
                                if (!string.IsNullOrEmpty(tildeSplit[6]))
                                    reporting_date = Convert.ToDateTime(tildeSplit[6]);
                                dt.Rows.Add(product_id, guild, day_id, run_id, run_nbr, version_id, reporting_date, reportingGroup);
                            }
                        }
                    }
                }
            }

            if (dt.Rows.Count > 0)
                InsertMergeParameters(dt, requestType, message);
        }

        private void InsertMergeParameters(DataTable dt, string requestType, ExceptionMessage message)
        {
            _ProcessMonitorMergeBatchRequestRepo.SaveUpdateDeleteSPData(new
            {
                @requestType = requestType.ToDatabaseValue(),
                @dt = dt,
                @user = message.UserIdentity.UserId
            }, false, SPParamType.Structured, message);
            requestType = requestType == "MERGE_GUILD_REPORT" ? "Merge Guild Report" : "Merge Guild Totals";
            message.LastUserMessage = "A new " + requestType + " batch request has been submitted.";
        }

        private bool GetStatusNextDayQueueExists(ExceptionMessage message)
        {
            try
            {
                MainViewModel<ProcessMonitorActionEntity> ModelData = _ProcessMonitorValidateNextDayRecordRepo.GetSPData(new { }, false, message, true);
                return ModelData.EntityList != null ? (ModelData.EntityList.FirstOrDefault().NextDayQueueCount > 0 ? false : true) : true;
            }
            catch
            {
                return true;
            }
        }
    }
    #endregion

    #region Process Monitor Offline
    public class BLProcessMonitorOffline : IBLProcessMonitorOffline
    {
        private readonly IProcessMonitorOfflineListRepository _ProcessMonitorOfflineListRepo;
        private readonly IProcessMonitorOfflineUpdateRepository _ProcessMonitorOfflineUpdateRepo;

        public BLProcessMonitorOffline(IProcessMonitorOfflineListRepository ProcessMonitorOfflineListRepo, IProcessMonitorOfflineUpdateRepository ProcessMonitorOfflineUpdateRepo)
        {
            _ProcessMonitorOfflineListRepo = ProcessMonitorOfflineListRepo;
            _ProcessMonitorOfflineUpdateRepo = ProcessMonitorOfflineUpdateRepo;

        }
        public List<ProcessMonitorOfflineEntity> GetRecordList(ProcessMonitorOfflineEntity searchContext, ExceptionMessage message)
        {
            List<ProcessMonitorOfflineEntity> ModelData = new List<ProcessMonitorOfflineEntity>();
            ModelData = _ProcessMonitorOfflineListRepo.GetSPData(new { }, true, message).EntityList;
           
            return ModelData;
        }
        public ProcessMonitorOfflineEntity Update(ProcessMonitorOfflineEntity updateEntity, ExceptionMessage message)
        {
            ProcessMonitorOfflineEntity ModelData = _ProcessMonitorOfflineUpdateRepo.SaveUpdateDeleteSPData(new { @action_cd = updateEntity.ActionCode, @rpt_param = updateEntity.ReportParam }, false, message).Entity;
            if (message.Status)
                message.LastUserMessage = "Your Request has been batched and you will be notified by e-mail when it is completed.";
            return ModelData;
        }
    }
    #endregion
}