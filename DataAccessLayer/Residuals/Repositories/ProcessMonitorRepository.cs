using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    #region Process Monitor
    public class ProcessMonitorRepository : GenericSPRepository<ProcessMonitorTreeModel, npc_sp_res_getTV_monitor_productstatus_net_Result>, IProcessMonitorRepository
    {
        public ProcessMonitorRepository() : base(ResProcNames.ProcessMonitorList)
        {
        }

        protected override List<ProcessMonitorTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_monitor_productstatus_net_Result> spResult)
        {
            List<ProcessMonitorTreeModel> ProcessMonitorEntityList = new List<ProcessMonitorTreeModel>();
            ProcessMonitorEntityList = (from a in spResult
                                        select new ProcessMonitorTreeModel
                                        {
                                            NodeId = a.child,
                                            NodeParentId = a.parent,
                                            NodeDescription = a.row_desc,
                                            NodeType = a.flag,
                                            NodeId1 = a.product_id,
                                            NodeLevelNumber = a.lvl2,
                                            NodeLevelNumber2 = a.lvl,
                                            NodeLevelNumber3 = a.lvl3
                                        }).ToList();
            return ProcessMonitorEntityList;
        }
    }

    public class ProcessMonitorDetailRepository : GenericSPRepository<ProcessMonitorDetailGridModel, npc_sp_res_getTV_monitor_productstatus_net_Result>, IProcessMonitorDetailRepository
    {
        int i = 0;
        public ProcessMonitorDetailRepository() : base(ResProcNames.ProcessMonitorList, true)
        {
        }

        protected override List<ProcessMonitorDetailGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_monitor_productstatus_net_Result> spResult)
        {
            List<ProcessMonitorDetailGridModel> ProcessEntityEntityDetailList = new List<ProcessMonitorDetailGridModel>();

            ProcessEntityEntityDetailList = (from a in spResult
                                             select new ProcessMonitorDetailGridModel
                                             {
                                                 ProductId = a.product_id,
                                                 GuildStkRoleId = a.guild_stk_role_id,
                                                 GuildStkRoleIdForTitle = a.No_column_name1,
                                                 DayId = a.day_id,
                                                 RunId = a.run_id,
                                                 RunNbr = a.run_nbr_1,
                                                 VersionId = a.version_id_1,
                                                 PeriodEnding = a.period_ending,
                                                 ReportingDate = a.reporting_date,
                                                 MpmNumber = a.mpm_number,
                                                 SeriesTitle = a.series_title,
                                                 SeasonTitle = a.season_title,
                                                 ProductTitle = a.product_title,
                                                 DueDate = a.due_dt,
                                                 TelecastDate = a.telecast_dt,
                                                 ExhibitionYr = a.exhibition_yr,
                                                 WindowNumber = a.window_number,
                                                 LevelNbr = a.level_nbr,
                                                 ReferenceDayId = a.reference_day_id,
                                                 PlatformName = a.platform_name,
                                                 HbsvObligationAmtItd = a.hbsv_obligation_amt_itd,
                                                 HbsvObligationAmtCurr = a.hbsv_obligation_amt_curr,
                                                 NwObligationAmtItd = a.nw_obligation_amt_itd,
                                                 NwObligationAmtCurr = a.nw_obligation_amt_curr,
                                                 SyObligationAmtItd = a.sy_obligation_amt_itd,
                                                 SyObligationAmtCurr = a.sy_obligation_amt_curr,
                                                 BcObligationAmtItd = a.bc_obligation_amt_itd,
                                                 BcObligationAmtCurr = a.bc_obligation_amt_curr,
                                                 PtObligationAmtItd = a.pt_obligation_amt_itd,
                                                 PtObligationAmtCurr = a.pt_obligation_amt_curr,
                                                 HvObligationAmtItd = a.hv_obligation_amt_itd,
                                                 HvObligationAmtCurr = a.hv_obligation_amt_curr,
                                                 OthObligationAmtItd = a.oth_obligation_amt_itd,
                                                 OthObligationAmtCurr = a.oth_obligation_amt_curr,
                                                 PymtAmtCurr = a.pymt_amt_curr,
                                                 Preparer = a.preparer,
                                                 MFMCode = a.mfm_cd,
                                                 RearrangedRunNbr = a.rearranged_run_nbr,
                                                 HistoricalInd = a.historical_ind,
                                                 R2MGroupCds = a.r2m_group_cds,
                                                 SAGStatus = a.sag__status_,
                                                 DGAStatus = a.dga__status_,
                                                 WGAStatus = a.wga__status_,
                                                 AFMStatus = a.afm__status_,
                                                 IATSEStatus = a.iatse__status_,
                                                 R2MGroupCd = a.r2m_group_cd,
                                                 StatusDesc = a.status_desc,
                                                 CalcStatus = a.calc_status,
                                                 ObligationAmtItd = a.obligation_amt_itd,
                                                 ObligationAmtCurr = a.obligation_amt_curr,
                                                 Guild = a.guild_nm,
                                                 MyIndex = i++
                                             }).ToList();
            return ProcessEntityEntityDetailList;
        }
    }

    public class ProcessMonitorProductResortRepository : GenericSPRepository<ProcessMonitorProductResortEnitiy, npc_sp_res_getTV_monitor_product_resort_Result>, IProcessMonitorProductResortRepository
    {
        int i = 0;
        public ProcessMonitorProductResortRepository() : base(ResProcNames.ProcessMonitorProductResort)
        {
        }

        protected override List<ProcessMonitorProductResortEnitiy> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_monitor_product_resort_Result> spResult)
        {
            List<ProcessMonitorProductResortEnitiy> ProcessMonitorProductResortList = new List<ProcessMonitorProductResortEnitiy>();

            ProcessMonitorProductResortList = (from a in spResult
                                               select new ProcessMonitorProductResortEnitiy
                                               {
                                                   ProductId = a.product_id,
                                                   GuildString = a.guild_str,
                                                   DayId = a.day_id,
                                                   RunId = a.run_id,
                                                   RunNbr = a.run_nbr,
                                                   VersionId = a.version_id,
                                                   ReportingDate = a.reporting_date,
                                                   SeriesTitle = a.series_title,
                                                   ProductTitle = a.product_title,
                                                   DayIdReportGroupCounter = a.day_id_rpt_group_ctr,
                                                   R2MGroupCodeString = a.r2m_group_cd_str,
                                                   MyIndex = i++
                                               }).ToList();
            return ProcessMonitorProductResortList;
        }
    }

    public class ProcessMonitorValidateDriverRepository : GenericSPRepository<ProcessMonitorValidateDriverEnitiy, npc_sp_res_getTV_monitor_validate_driver_Result>, IProcessMonitorValidateDriverRepository
    {
        public ProcessMonitorValidateDriverRepository() : base(ResProcNames.ProcessMonitorValidateDriver)
        {
        }

        protected override List<ProcessMonitorValidateDriverEnitiy> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_monitor_validate_driver_Result> spResult)
        {
            List<ProcessMonitorValidateDriverEnitiy> ProcessMonitorProductResortList = new List<ProcessMonitorValidateDriverEnitiy>();

            ProcessMonitorProductResortList = (from a in spResult
                                               select new ProcessMonitorValidateDriverEnitiy
                                               {
                                                   TransType = a.pr_trans_type,
                                                   ProcessId = a.process_id,
                                                   SAPCompCode = a.pr_z_sap_comp_cd,
                                                   SAPFormat = a.pr_z_sap_format,
                                                   SAPGLAccount = a.pr_z_sap_gl_acct,
                                                   SAPMarket = a.pr_z_sap_market,
                                                   SAPMPM = a.pr_z_sap_mpm,
                                                   SAPTerritory = a.pr_z_sap_territory,
                                                   SAPIntlOrd = a.pr_z_sap_intl_ord,
                                                   VendorId = a.vendor_id,
                                                   ErrorMsg = a.error_msg
                                               }).ToList();
            return ProcessMonitorProductResortList;
        }
    }

    public class ProcessMonitorRejectRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_reject_Result>, IProcessMonitorRejectRepository
    {
        int i = 0;
        public ProcessMonitorRejectRepository() : base(ResProcNames.ProcessMonitorReject)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_reject_Result> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();

            ProcessMonitorActionList = (from a in spResult
                                        select new ProcessMonitorActionGridModel
                                        {
                                            SeriesTitle = a.series_title,
                                            ProductTitle = a.product_title,
                                            GuildName = a.guild_nm,
                                            R2MGroupCode = a.r2m_group_cd,
                                            PeriodEnding = a.period_ending,
                                            RunNumber = a.run_nbr,
                                            ReArrangedRunNbr = a.rearranged_run_nbr,
                                            R2MCode = a.r2m_cd,
                                            Result = a.result,
                                            ErrorIndicator = a.error_ind,
                                            MyIndex = i++
                                        }).ToList();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorDeferRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_defer_Result>, IProcessMonitorDeferRepository
    {
        int i = 0;
        public ProcessMonitorDeferRepository() : base(ResProcNames.ProcessMonitorDefer)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_defer_Result> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();

            ProcessMonitorActionList = (from a in spResult
                                        select new ProcessMonitorActionGridModel
                                        {
                                            SeriesTitle = a.series_title,
                                            ProductTitle = a.product_title,
                                            GuildName = a.guild_nm,
                                            R2MGroupCode = a.r2m_group_cd,
                                            PeriodEnding = a.period_ending,
                                            RunNumber = a.run_nbr,
                                            ReArrangedRunNbr = a.rearranged_run_nbr,
                                            R2MCode = a.r2m_cd,
                                            Result = a.result,
                                            ErrorIndicator = a.error_ind,
                                            MyIndex = i++
                                        }).ToList();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorUnDeferRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_undefer_Result>, IProcessMonitorUnDeferRepository
    {
        int i = 0;
        public ProcessMonitorUnDeferRepository() : base(ResProcNames.ProcessMonitorUnDefer)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_undefer_Result> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();

            ProcessMonitorActionList = (from a in spResult
                                        select new ProcessMonitorActionGridModel
                                        {
                                            SeriesTitle = a.series_title,
                                            ProductTitle = a.product_title,
                                            GuildName = a.guild_nm,
                                            R2MGroupCode = a.r2m_group_cd,
                                            PeriodEnding = a.period_ending,
                                            RunNumber = a.run_nbr,
                                            ReArrangedRunNbr = a.rearranged_run_nbr,
                                            R2MCode = a.r2m_cd,
                                            Result = a.result,
                                            ErrorIndicator = a.error_ind,
                                            MyIndex = i++
                                        }).ToList();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorApproveRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_approve_Result>, IProcessMonitorApproveRepository
    {
        int i = 0;
        public ProcessMonitorApproveRepository() : base(ResProcNames.ProcessMonitorApprove)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_approve_Result> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();

            ProcessMonitorActionList = (from a in spResult
                                        select new ProcessMonitorActionGridModel
                                        {
                                            SeriesTitle = a.series_title,
                                            ProductTitle = a.product_title,
                                            GuildName = a.guild_nm,
                                            R2MGroupCode = a.r2m_group_cd,
                                            PeriodEnding = a.period_ending,
                                            RunNumber = a.run_nbr,
                                            ReArrangedRunNbr = a.rearranged_run_nbr,
                                            R2MCode = a.r2m_cd,
                                            Result = a.result,
                                            ErrorIndicator = a.error_ind,
                                            MyIndex = i++
                                        }).ToList();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorReturnToPrepRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_return_to_prep_Result>, IProcessMonitorReturnToPrepRepository
    {
        int i = 0;
        public ProcessMonitorReturnToPrepRepository() : base(ResProcNames.ProcessMonitorReturnToPrep)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_return_to_prep_Result> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();

            ProcessMonitorActionList = (from a in spResult
                                        select new ProcessMonitorActionGridModel
                                        {
                                            SeriesTitle = a.series_title,
                                            ProductTitle = a.product_title,
                                            GuildName = a.guild_nm,
                                            R2MGroupCode = a.r2m_group_cd,
                                            PeriodEnding = a.period_ending,
                                            RunNumber = a.run_nbr,
                                            ReArrangedRunNbr = a.rearranged_run_nbr,
                                            R2MCode = a.r2m_cd,
                                            Result = a.result,
                                            ErrorIndicator = a.error_ind,
                                            MyIndex = i++
                                        }).ToList();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorCertifyRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_certify_Result>, IProcessMonitorCertifyRepository
    {
        public ProcessMonitorCertifyRepository() : base(ResProcNames.ProcessMonitorCertify)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_certify_Result> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();

            ProcessMonitorActionList = (from a in spResult
                                        select new ProcessMonitorActionGridModel
                                        {
                                            SeriesTitle = a.series_title,
                                            ProductTitle = a.product_title,
                                            GuildName = a.guild_nm,
                                            R2MGroupCode = a.r2m_group_cd,
                                            PeriodEnding = a.period_ending,
                                            RunNumber = a.run_nbr,
                                            ReArrangedRunNbr = a.rearranged_run_nbr,
                                            R2MCode = a.r2m_cd,
                                            Result = a.result,
                                            ErrorIndicator = a.error_ind
                                        }).ToList();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorReleaseRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_release_Result>, IProcessMonitorReleaseRepository
    {
        int i = 0;
        public ProcessMonitorReleaseRepository() : base(ResProcNames.ProcessMonitorRelease)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_release_Result> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();

            ProcessMonitorActionList = (from a in spResult
                                        select new ProcessMonitorActionGridModel
                                        {
                                            SeriesTitle = a.series_title,
                                            ProductTitle = a.product_title,
                                            GuildName = a.guild_nm,
                                            R2MGroupCode = a.r2m_group_cd,
                                            PeriodEnding = a.period_ending,
                                            RunNumber = a.run_nbr,
                                            ReArrangedRunNbr = a.rearranged_run_nbr,
                                            R2MCode = a.r2m_cd,
                                            Result = a.result,
                                            ErrorIndicator = a.error_ind,
                                            AlertUserIndicator = a.alert_user_ind,
                                            MyIndex = i++
                                        }).ToList();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorCleanupRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_validate_cleanup_results>, IProcessMonitorCleanupRepository
    {
        public ProcessMonitorCleanupRepository() : base(ResProcNames.ProcessMonitorCleanup)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_validate_cleanup_results> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorValidateRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_validate_results>, IProcessMonitorValidateRepository
    {
        public ProcessMonitorValidateRepository() : base(ResProcNames.ProcessMonitorValidate)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_validate_results> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorValidateCleanupRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_updTV_monitor_validate_cleanup_Result>, IProcessMonitorValidateCleanupRepository
    {
        public ProcessMonitorValidateCleanupRepository() : base(ResProcNames.ProcessMonitorValidateCleanup)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_monitor_validate_cleanup_Result> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorGuildReportRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_gettv_monitor_guildrptdetl_Result>, IProcessMonitorGuildReportRepository
    {
        public ProcessMonitorGuildReportRepository() : base(ResProcNames.ProcessMonitorGuildReport)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettv_monitor_guildrptdetl_Result> spResult)
        {
            int i = 0;
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();
            ProcessMonitorActionList = (from a in spResult
                                        select new ProcessMonitorActionGridModel
                                        {
                                            GuildStkRoleId = a.guild_stk_role_id,
                                            SeriesTitle = a.series_alpha_code,
                                            SAPMPM = a.mpm_number,
                                            ProductTitle = a.product_title,
                                            DayId = a.day_dt,
                                            RunString = a.run_Str,
                                            R2MGroupCode = a.r2m_cd,
                                            VersionId = a.version_id,
                                            PeriodEnding = a.No_column_name1,
                                            RptGroup = a.rpt_group_cd,
                                            ProductId = a.product_id,
                                            MyIndex = i++
                                        }).ToList();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorMergeBatchRequestRepository : GenericSPRepository<ProcessMonitorActionGridModel, npc_sp_res_upd_guild_merge_batch_request_details_Result>, IProcessMonitorMergeBatchRequestRepository
    {
        public ProcessMonitorMergeBatchRequestRepository() : base(ResProcNames.ProcessMonitorMergeRequest, SPParamType.Structured, 1)
        {
        }

        protected override List<ProcessMonitorActionGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_upd_guild_merge_batch_request_details_Result> spResult)
        {
            List<ProcessMonitorActionGridModel> ProcessMonitorActionList = new List<ProcessMonitorActionGridModel>();
            return ProcessMonitorActionList;
        }
    }

    public class ProcessMonitorValidateNextDayRecordRepository : GenericSPRepository<ProcessMonitorActionEntity, npc_sp_res_validate_nextday_record_Result>, IProcessMonitorValidateNextDayRecordRepository
    {
        public ProcessMonitorValidateNextDayRecordRepository() : base(ResProcNames.ProcessMonitorValidateNextDayRecord)
        {
        }

        protected override List<ProcessMonitorActionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_validate_nextday_record_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessMonitorActionEntity
                    {
                        NextDayQueueCount = a.No_column_name1,
                    }).ToList();
        }
    }
    #endregion

    #region Process Monitor Offline
    public class ProcessMonitorOfflineListRepository : GenericSPRepository<ProcessMonitorOfflineEntity, npc_sp_res_getTV_monitor_offline_net_Result>, IProcessMonitorOfflineListRepository
    {
        public ProcessMonitorOfflineListRepository() : base(ResProcNames.ProcessMonitorOfflineList)
        {
        }
        protected override List<ProcessMonitorOfflineEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_monitor_offline_net_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessMonitorOfflineEntity
                    {
                        Action = a.action_desc,
                        BatchStatus = a.batch_status,
                        PeriodEnd = a.period_end,
                        ReportingDate = a.reporting_date,
                        ReleaseDate = a.release_date,
                        ReportingGroup = a.reporting_group,
                        PaymentType = a.pymt_type,
                        ObligationStatus = a.obligation_status,
                        CalcType = a.calc_type,
                        Guilds = a.guilds,
                        MPMNumber = a.mpm_number,
                        SeriesTitle = a.family,
                        Season = a.product,
                        Episode = a.issue,
                        Version = a.version_id,
                        MarketGroups = a.r2m_groups,
                        SubmittedCount = a.submitted_product_count,
                        CompletedCount = a.completed_product_count,
                        StartTime = a.start_time,
                        EndTime = a.end_time,
                        RequestedBy = a.requested_by,
                        RequestDate = a.request_date,
                        RequestId = a.request_id
                    }).ToList();
        }
    }
    public class ProcessMonitorOfflineUpdateRepository : GenericSPRepository<ProcessMonitorOfflineEntity, npc_sp_res_updTV_monitor_offline_batch_submit_Result>, IProcessMonitorOfflineUpdateRepository
    {
        public ProcessMonitorOfflineUpdateRepository() : base(ResProcNames.ProcessMonitorOfflineUpdate)
        {
        }
    }
    #endregion
}
