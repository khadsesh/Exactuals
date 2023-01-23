using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class DataStagingConsoleRepository : GenericSPRepository<DataStagingConsoleEntity, npc_sp_stg_getdsa_console_list_Result>, IDataStagingConsoleRepository
    {
        public DataStagingConsoleRepository() : base(DataStagingProcNames.DataStagingConsoleRepository)
        {
        }

        protected override List<DataStagingConsoleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getdsa_console_list_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingConsoleEntity
                    {
                        LoadIndicator = a.load_ind,
                        SourceCode = a.source_cd,
                        ScheduleId = a.schedule_id,
                        SourceScheduleId = a.source_schedule_id,
                        CalenderSourceCode = a.cal_source_cd,
                        DayId = a.day_id,
                        FilesReady = a.files_ready,
                        RequestStatus = a.request_status,
                        RequestId = a.request_id,
                        RunRevenueMatrix = a.rev_matrix_ind,
                        AcceptIndicator = a.accept_ind,
                        ConvertDate = a.convert_dt,
                        ConvertIndicator = a.convert_ind,
                        CurrentStatus = a.current_status,
                        DisplayScheduleId = a.display_schedule_id,
                        DisplaySourceScheduleId = a.display_source_schedule_id,
                        ErrorAmount = a.error_amt.GetValueOrDefault(),
                        ErrorRecordCount = a.error_record_count,
                        ErrorReprocIndicator = a.error_reproc_ind,
                        FinalizeIndicator = a.finalize_ind,
                        LoadDate = a.load_dt,
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        ReSumIndicator = a.resum_ind,
                        SourceStatus = a.SourceStatus,
                        SumDate = a.sum_dt,
                        TempdsAmount = a.temp_ds_amt.GetValueOrDefault() ,
                        UnloadIndicator = a.unload_ind,
                        ValidRecordCount = a.valid_record_count
                    }).ToList();
        }
    }

    public class DataStagingConsoleClosePeriodRepository : GenericSPRepository<DataStagingConsoleClosePeriodEntity, npc_sp_stg_getdsa_console_list_close_period_Result>, IDataStagingConsoleClosePeriodRepository
    {
        public DataStagingConsoleClosePeriodRepository() : base(DataStagingProcNames.DataStagingConsoleClosePeriodRepository)
        {
        }
        protected override List<DataStagingConsoleClosePeriodEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getdsa_console_list_close_period_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingConsoleClosePeriodEntity
                    {
                        SourceCode = a.source_cd,
                        RunDate = a.run_dt,
                        SummedAmount = a.Summed_Amount,
                        RequiredForPeriodClose = a.No_column_name1
                    }).ToList();

        }
    }

    public class DataStagingConsoleAUDRepository : GenericSPRepository<DataStagingConsoleEntity, npc_sp_stg_upddsa_console_list_Result>, IDataStagingConsoleAUDRepository
    {
        public DataStagingConsoleAUDRepository() : base(DataStagingProcNames.DataStagingConsoleAUDRepository)
        {
        }
    }

    public class DataStagingConsoleCheckDependencyRepository : GenericSPRepository<DataStagingConsoleCheckDependencyEntity, npc_sp_stg_upddsa_console_chk_Dependency_Result>, IDataStagingConsoleCheckDependencyRepository
    {
        public DataStagingConsoleCheckDependencyRepository() : base(DataStagingProcNames.DatastagingConsoleCheckDependencyRepository)
        {
        }

        protected override List<DataStagingConsoleCheckDependencyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_upddsa_console_chk_Dependency_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingConsoleCheckDependencyEntity
                    {
                        SourceCode = a.source_cd,
                        DefinitionSourceCode = a.Def_Source_cd
                    }).ToList();
        }
    }

    public class DataStagingConsoleClosePeriodAUDRepository : GenericSPRepository<DataStagingConsoleClosePeriodEntity, npc_sp_stg_upddsa_console_list_close_period_Result>, IDataStagingConsoleClosePeriodAUDRepository
    {
        public DataStagingConsoleClosePeriodAUDRepository() : base(DataStagingProcNames.DataStagingConsoleClosePeriodAUDRepository)
        {
        }
    }

    public class DataStagingConsoleRoleForwardDetailRepository : GenericSPRepository<DataStagingConsoleRollForwardDetailEntity, npc_sp_stg_getdsa_console_rollforward_detail_Result>, IDataStagingConsoleRoleForwardDetailRepository
    {
        public DataStagingConsoleRoleForwardDetailRepository() : base(DataStagingProcNames.DataStagingConsoleRoleForwardDetailRepository)
        {
        }

        protected override List<DataStagingConsoleRollForwardDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getdsa_console_rollforward_detail_Result> spResult)
        {
            return (from a in spResult
                    select new DataStagingConsoleRollForwardDetailEntity
                    {
                        FromPeriodEndDate = a.from_period_end_dt,
                        NextMonthDayId = a.next_month_day_id,
                        NextMonthEndDate = a.next_month_end_dt,
                        NextQuaterDayId = a.next_qtr_day_id,
                        NextQuaterEndDate = a.next_qtr_end_dt,
                        DisableQuarterEndIndicator = a.disable_qtr_end_ind
                    }).ToList();
        }
    }
}
