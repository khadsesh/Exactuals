using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SchedulingCalcMasterRatesRepository : GenericSPRepository<SchedulingCalcMasterRatesEntity, npc_sp_stg_HVARMaintRatesDisp_Result>, ISchedulingCalcMasterRatesRepository
    {
        public SchedulingCalcMasterRatesRepository() : base(DataStagingProcNames.SchedulingCalcMasterRatesRepository)
        {
        }

        protected override List<SchedulingCalcMasterRatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_HVARMaintRatesDisp_Result> spResult)
        {
            List<SchedulingCalcMasterRatesEntity> objSchedulingCalcMasterRatesEntity = new List<SchedulingCalcMasterRatesEntity>();
            objSchedulingCalcMasterRatesEntity = (from a in spResult
                                                  select new SchedulingCalcMasterRatesEntity
                                                  {
                                                      PriorPeriodGridCol = a.PriorPeriod,
                                                      PriorPeriod = a.PriorPeriod,
                                                      HvArCalcRulesRateId = a.hv_ar_calc_rules_rate_id,
                                                      Rate = a.rate,
                                                      EffectiveDate = a.Eff_dt
                                                  }).ToList();
            return objSchedulingCalcMasterRatesEntity;
        }
    }

    public class SchedulingCalcMasterRatesAUDRepository : GenericSPRepository<SchedulingCalcMasterRatesEntity, npc_sp_stg_HVARMaintRatesSave_Result>, ISchedulingCalcMasterRatesAUDRepository
    {
        public SchedulingCalcMasterRatesAUDRepository() : base(DataStagingProcNames.SchedulingClacMasterRatesAUDRepository)
        {
        }
    }
}
