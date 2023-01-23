using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{

    public class SchedulingSuspendedSourceRepository : GenericSPRepository<SchedulingSuspendedSourceGridModel, npc_sp_stg_getsuspend_errors_Result>, ISchedulingSuspendedSourceRepository
    {
        public SchedulingSuspendedSourceRepository() : base(DataStagingProcNames.SchedulingSuspendedSourceRepository)
        {
        }

        protected override List<SchedulingSuspendedSourceGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsuspend_errors_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSuspendedSourceGridModel
                    {
                        ErrorDescription = a.err_desc8187773716,
                        Amount = a.amount8187773716,
                        SuspendId = a.suspend_id,
                        DeleteIndicator = a.delete_ind,
                        ErrorDataColumn1 = a.error_data_col1,
                        ErrorDataColumn2 = a.error_data_col2,
                        ErrorDataColumn3 = a.error_data_col3,
                        ErrorDataColumn4 = a.error_data_col4,
                        ErrorDataColumn5 = a.error_data_col5
                    }).ToList();
        }
    }

    public class SchedulingSuspendedSourceDetailRepository : GenericSPRepository<SchedulingSuspendedSourceEntity, npc_sp_stg_getsuspnd_errdetail_Result>, ISchedulingSuspendedSourceDetailRepository
    {
        public SchedulingSuspendedSourceDetailRepository() : base(DataStagingProcNames.SchedulingSuspendedSourceDetailRepository)
        {
        }
    }

    public class SchedulingSuspendedStatusRepository : GenericSPRepository<SuspendedStatusEntity, npc_sp_stg_getsuspnd_status_Result>, ISchedulingSuspendedStatusRepository
    {
        public SchedulingSuspendedStatusRepository() : base(DataStagingProcNames.SchedulingSuspendedStatusRepository)
        {
        }

        protected override List<SuspendedStatusEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsuspnd_status_Result> spResult)
        {
            return (from a in spResult
                    select new SuspendedStatusEntity
                    {
                        CreditDollar = a.acr_dlr,
                        CreditDollarCount = a.acr_dlr_cnt,
                        CreditUnit = a.acr_unt,
                        CreditUnitCount = a.acr_unt_cnt,
                        DebitDollar = a.adb_dlr,
                        DebitDollarCount = a.adb_dlr_cnt,
                        DebitUnit = a.adb_unt,
                        DebitUnitCount = a.adb_unt_cnt
                    }).ToList();
        }
    }

    public class SchedulingSuspendedFieldSourceColumnRepository : GenericSPRepository<FieldSourceColumnListEntity, npc_sp_stg_getfldsrc_srcerrcollist_Result>, ISchedulingSuspendedFieldSourceColumnRepository
    {
        public SchedulingSuspendedFieldSourceColumnRepository() : base(DataStagingProcNames.SchedulingSuspendedFieldSourceColumnRepository)
        {
        }

        protected override List<FieldSourceColumnListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getfldsrc_srcerrcollist_Result> spResult)
        {
            return (from a in spResult
                    select new FieldSourceColumnListEntity
                    {
                        SourceCode = a.source_cd,
                        EffectiveDate = a.eff_dt,
                        SequenceNumber = a.sequence_nbr,
                        ColumnHeading = a.col_heading,
                        Fieldlength = a.Field_length
                    }).ToList();
        }
    }
}