using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SchedulingFeederSystemRepository : GenericSPRepository<SchedulingFeederSystemEntity, npc_sp_stg_getfdr_syslst_Result>, ISchedulingFeederSystemRepository
    {
        public SchedulingFeederSystemRepository() : base(DataStagingProcNames.SchedulingFeederSystemRepository)
        {
        }

        protected override List<SchedulingFeederSystemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getfdr_syslst_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingFeederSystemEntity
                    {
                        FeederSystemCode = a.feeder_system_cd,
                        FeederSystemDescription = a.feeder_system_desc,
                        CalenderSourceCode = a.cal_source_cd,
                        EffectiveDate = a.eff_dt,
                        ExpireDate = a.exp_dt
                    }).ToList();
        }
    }
    public class SchedulingFeederSystemDetailRepository : GenericSPRepository<SchedulingFeederSystemEntity, npc_sp_stg_getfdr_systemdetail_Result>, ISchedulingFeederSystemDetailRepository
    {
        public SchedulingFeederSystemDetailRepository() : base(DataStagingProcNames.SchedulingFeederSystemDetailRepository)
        {
        }

        protected override List<SchedulingFeederSystemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getfdr_systemdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingFeederSystemEntity
                    {
                        FeederSystemCode = a.feeder_system_cd,
                        FeederSystemDescription = a.feeder_system_desc,
                        CalenderSourceCode = a.cal_source_cd,
                        EffectiveDate = a.eff_dt,
                        ExpireDate = a.exp_dt,
                        Createdby = a.created_by,
                        CreatedDate = Convert.ToString(a.created_dt),
                        RevisedBy = a.revised_by,
                        RevisedDate = Convert.ToString(a.revised_dt)
                    }).ToList();
        }
    }
    public class SchedulingFeederSystemAUDRepository : GenericSPRepository<SchedulingFeederSystemEntity, npc_sp_stg_updfdr_systemdetail_Reuslt>, ISchedulingFeederSystemAUDRepository
    {
        public SchedulingFeederSystemAUDRepository() : base(DataStagingProcNames.SchedulingFeederSystemAUDRepository)
        {
        }
    }
}