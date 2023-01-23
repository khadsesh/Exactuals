using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SourceTablesCallLetterRepository : GenericSPRepository<SourceTablesCallLetterEntity, npc_sp_stg_getsrctab_calltrlst_Result>, ISourceTablesCallLetterRepository
    {
        public SourceTablesCallLetterRepository() : base(DataStagingProcNames.SourceTablesCallLetterRepository)
        {
        }

        protected override List<SourceTablesCallLetterEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrctab_calltrlst_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesCallLetterEntity
                    {
                        CallLetterId = a.call_letter_id,
                        CallLetterCode = a.call_letter_cd,
                        CallLetterDescription = a.call_letter_desc,
                        R2MCode = a.r2m_cd,
                        EffectiveDate = a.eff_dt,
                        ExpireDate = a.exp_dt,
                    }).ToList();
        }
    }

    public class SourceTablesCallLetterDetailRepository : GenericSPRepository<SourceTablesCallLetterEntity, npc_sp_stg_getsrctab_calltrdetail_Result>, ISourceTablesCallLetterDetailRepository
    {
        public SourceTablesCallLetterDetailRepository() : base(DataStagingProcNames.SourceTablesCallLetterDetailRepository)
        {
        }

        protected override List<SourceTablesCallLetterEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrctab_calltrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SourceTablesCallLetterEntity
                    {
                        CallLetterCode = a.call_letter_cd,
                        CallLetterDescription = a.call_letter_desc,
                        R2MCode = a.r2m_cd,
                        EffectiveDate = a.eff_dt,
                        ExpireDate = a.exp_dt,
                        Createdby = a.created_by,
                        RevisedBy = a.revised_by,
                        CreatedDate = a.created_dt,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SourceTablesCallLetterAUDRepository : GenericSPRepository<SourceTablesCallLetterEntity, npc_sp_stg_updsrc_callltrdetail_Result>, ISourceTablesCallLetterAUDRepository
    {
        public SourceTablesCallLetterAUDRepository() : base(DataStagingProcNames.SourceTablesCallLetterAUDRepository)
        {
        }
    }
}