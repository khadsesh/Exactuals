using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingCalcMasterR2MRepository : IGenericSPRepository<SchedulingCalcMasterR2MEntity, npc_sp_stg_HVARMaintR2MScreenData_Result> { }
}