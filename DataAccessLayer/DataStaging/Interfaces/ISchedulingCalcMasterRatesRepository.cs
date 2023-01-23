using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingCalcMasterRatesRepository : IGenericSPRepository<SchedulingCalcMasterRatesEntity, npc_sp_stg_HVARMaintRatesDisp_Result> { }
    public interface ISchedulingCalcMasterRatesAUDRepository : IGenericSPRepository<SchedulingCalcMasterRatesEntity, npc_sp_stg_HVARMaintRatesSave_Result> { }
}

