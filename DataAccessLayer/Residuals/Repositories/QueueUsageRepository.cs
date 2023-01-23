using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class QueueUsageListRepository : GenericSPRepository<QueueUsageGridModel, npc_sp_res_getque_usg_trigrunlst_net_Result>, IQueueUsageListRepository
    {
        public QueueUsageListRepository() : base(ResProcNames.QueueUsageList)
        {
        }
        protected override List<QueueUsageGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getque_usg_trigrunlst_net_Result> spResult)
        {
            return (from a in spResult
                    select new QueueUsageGridModel
                    {
                        SelectedIndicator = a.selected_ind,
                        UTrackId = a.utrack_id,
                        ProductId = a.product_id,
                        SeriesTitle = a.series_title,
                        SeasonTitle = a.season_title,
                        EpisodeTitle = a.episode_title,
                        MpmNumber = a.mpm_number,
                        VersionId = a.version_id,
                        RunNumber = a.run_nbr,
                        R2mCode = a.r2m_cd,
                        AirDate = a.air_dt != null ? a.air_dt.GetValueOrDefault().ToString("MM/dd/yyyy") : null,
                        ExhibitionYear = a.exhibition_year,
                        WindowNumber = a.window_nbr,
                        LevelNumber = a.level_nbr,
                        referenceDayId = a.reference_day_id,
                        R2MGroupCode = a.r2m_group_cd,
                        AvailabilityFromDate = a.availability_from_date,
                        AvailabilityToDate = a.availability_to_date,
                        CallLetterCode = a.call_letter_cd,
                        TerrCode = a.terr_cd,
                        CalcType = a.calc_type,
                        GenericId = a.generic_id,
                        GuildsSubmit = a.guildssubmit,
                        SAGStatus = a.SAG__Status_,
                        WGAStatus = a.WGA__Status_,
                        DGAStatus = a.DGA__Status_,
                        IATSEStatus = a.IATSE__Status_,
                        AFMStatus = a.AFM__Status_
                    }).ToList();
        }
    }

    public class QueueUsageAUDRepository : GenericSPRepository<QueueUsageEntity, npc_sp_res_updque_usg_trigrun_submit_Result>, IQueueUsageAUDRepository
    {
        public QueueUsageAUDRepository() : base(ResProcNames.QueueUsageAUD) { }
    }

    public class QueueUsageTriggeringRunListRepository : GenericSPRepository<QueueUsageTriggeringRunListGridModel, npc_sp_res_getTV_usagetriggeringrundetail_Result>, IQueueUsageTriggeringRunListRepository
    {
        public QueueUsageTriggeringRunListRepository() : base(ResProcNames.QueueUsageTriggeringRunList) { }

        protected override List<QueueUsageTriggeringRunListGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_usagetriggeringrundetail_Result> spResult)
        {
            return (from a in spResult
                    select new QueueUsageTriggeringRunListGridModel
                    {
                        ProductId = a.product_id,
                        R2MCode = a.r2m_cd,
                        RunNumber = a.run_nbr,
                        HistoricalIndicator = a.historical_ind,
                        TelecastDate = a.telecast_dt,
                        NonUTrackIndicator = a.non_utrack_ind,
                        OneThirdHouseholdIndicator = a.one_third_household_ind,
                        Comment = a.comment,
                        UTrackId = a.utrack_id,
                        MarketId = a.market_id,
                        R2MCode1 = a.r2m_cd1,
                        RunNumber1 = a.run_nbr1,
                        AirDate = a.air_dt,
                        TerritoryCode = a.terr_cd,
                        CallLetter = a.call_letter,
                        StartTime = a.start_tm,
                        EndTime = a.end_tm,
                        TimeZone = a.timezone,
                        ParisMarket = a.paris_mrkt,
                        ParisAffiliation = a.paris_affiliation,
                        CreatedDate = a.created_dt,
                        RevisedDate = a.revised_dt,
                        CancellationCode = a.cancellation_cd,
                        CancelledDate = a.cancelled_dt,
                        CancelledBy = a.cancelled_by,
                        DisableNonUTrackIndicator = a.disable_non_utrack_ind,
                        DisableHistoricalIndicator = a.disable_historical_ind,
                        DisableCancellationddlbind = a.disable_cancellation_ddlb_ind,
                        VendorRecordId = a.vendor_record_id,
                        CallLetterDigitalId = a.call_letter_digital_id,
                    }).ToList();
        }
    }

    public class QueueUsageTriggeringRunDetailRepository : GenericSPRepository<QueueUsageEntity, npc_sp_res_getTV_usagetriggeringrunnbr_Result>, IQueueUsageTriggeringRunDetailRepository
    {
        public QueueUsageTriggeringRunDetailRepository() : base(ResProcNames.QueueUsageTriggeringRunDetail) { }

        protected override List<QueueUsageEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_usagetriggeringrunnbr_Result> spResult)
        {
            return (from a in spResult
                    select new QueueUsageEntity
                    {
                        MFMCode = a.mfm_cd,
                        ProductLengthCode = a.product_length_cd,
                        TriggeringRun = a.No_column_name1
                    }).ToList();
        }
    }

    public class QueueUsageTriggeringRunAUDRepository : GenericSPRepository<QueueUsageEntity, npc_sp_res_updTV_usagetriggeringrundetail_Result>, IQueueUsageTriggeringRunAUDRepository
    {
        public QueueUsageTriggeringRunAUDRepository() : base(ResProcNames.QueueUsageTriggeringRunAUD, 14) { }
    }

    public class QueueUsageMassDetailRepository : GenericSPRepository<QueueUsageMassUpdateEntity, npc_sp_res_getTV_usage_massdetail_Result>, IQueueUsageMassDetailRepository
    {
        public QueueUsageMassDetailRepository() : base(ResProcNames.QueueUsageMassDetail) { }

        protected override List<QueueUsageMassUpdateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_usage_massdetail_Result> spResult)
        {
            return (from a in spResult
                    select new QueueUsageMassUpdateEntity
                    {
                        TotalPages = a.total_pages,
                        RunId = a.run_id,
                        R2MCode = a.r2m_cd,
                        RunNumber = a.run_nbr,
                        TelecastDateFormatted = a.telecast_dt,
                        MarketId = a.market_id,
                        CallLetter = a.call_letter,
                        HistoricalIndicator = a.historical_ind,
                        NonUtrackIndicator = a.non_utrack_ind,
                        OneThirdHouseholdIndicator = a.one_third_household_ind,
                        UtrackId = a.utrack_id,
                        SortId = a.sort_id,
                        DisableCancellationIndicator = a.disable_cancellation_ddlb_ind,
                        DisableHistoricalIndicator = a.disable_historical_ind,
                        DisableRowIndicator = a.disable_row_ind,
                    }).ToList();
        }
    }

    public class QueueUsageMassDetailAUDRepository : GenericSPRepository<QueueUsageEntity, npc_sp_res_updTV_usage_massdetail_Result>, IQueueUsageMassDetailAUDRepository
    {
        public QueueUsageMassDetailAUDRepository() : base(ResProcNames.QueueUsageMassDetailAUD) { }
    }

    public class QueueUsageUploadUsageAUDRepository : GenericSPRepository<QueueUsageUploadUsageEntity, npc_sp_res_updset_usage_interfaced_upload_Result>, IQueueUsageUploadUsageAUDRepository
    {
        public QueueUsageUploadUsageAUDRepository() : base(ResProcNames.QueueUsageUploadUsageAUD) { }

        protected override List<QueueUsageUploadUsageEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updset_usage_interfaced_upload_Result> spResult)
        {
            return (from a in spResult
                    select new QueueUsageUploadUsageEntity
                    {
                        PicNumber = a.No_column_name1,
                        R2MCode = a.No_column_name2,
                        RunNumber = a.No_column_name3,
                        TelecastDate = a.No_column_name4,
                        CallLetter = a.No_column_name5,
                        Comment = a.No_column_name6
                    }).ToList();
        }
    }

    public class MarketSelectionSearchRepository : GenericSPRepository<MarketSelectionEntity, npc_sp_res_getusage_mktxref_lst_Result>, IMarketSelectionSearchRepository
    {
        public MarketSelectionSearchRepository() : base(ResProcNames.MarketSelectionSearch) { }

        protected override List<MarketSelectionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getusage_mktxref_lst_Result> spResult)
        {
            return (from a in spResult
                    select new MarketSelectionEntity
                    {
                        MarketId = a.market_id,
                        CallLetter = a.call_letter,
                        CallLetterDigitalId = a.call_letter_digital_id,
                        City = a.city,
                        State = a.state,
                        ParisClassification = a.paris_classification,
                        TerritoryCode = a.terr_cd,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        ActiveIndicator = a.active_ind,
                        ParisAffiliation = a.paris_affiliation,
                        ParisMarket = a.paris_mrkt,
                        CustomerNumber = a.cust_no,
                        Timezone = a.timezone
                    }).ToList();
        }
    }
}