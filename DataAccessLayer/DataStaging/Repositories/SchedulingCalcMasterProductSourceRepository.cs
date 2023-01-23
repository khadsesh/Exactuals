using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SchedulingCalcMasterProductAndSourceRepository : GenericSPRepository<SchedulingCalcMasterProductAndSourceEntity, npc_sp_stg_ProdGrpSel_Result>, ISchedulingCalcMasterProductAndSourceRepository
    {
        public SchedulingCalcMasterProductAndSourceRepository() : base(DataStagingProcNames.SchedulingCalcMasterProductAndSourceRepository)
        {
        }

        protected override List<SchedulingCalcMasterProductAndSourceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_ProdGrpSel_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingCalcMasterProductAndSourceEntity
                    {
                        Source = a.Source,
                        ContractGroupDesc = a.contract_group_desc,
                        GroupId = a.group_id,
                        SourceCode = a.Source_cd,
                        PPeriod = a.Prior_Period,
                        NoSource = a.No_column_name1
                    }).ToList();
        }
    }
    public class SchedulingCalcMasterProductAndSourceAUDRepository : GenericSPRepository<SchedulingCalcMasterProductAndSourceEntity, npc_sp_stg_ProdGrpSave_Result>, ISchedulingCalcMasterProductAndSourceAUDRepository
    {
        public SchedulingCalcMasterProductAndSourceAUDRepository() : base(DataStagingProcNames.SchedulingCalcMasterProductAndSourceAUDRepository)
        {
        }
    }
}