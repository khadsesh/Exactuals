using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingCalcMasterGLCodeRepository : IGenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintGLSrcUpd_Result> { }
    public interface ISchedulingCalcMasterGLCodeAUDRepository : IGenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintGLSrcUpd_Result> { }
    public interface ISchedulingCalcMasterGLCodeDetailRepository : IGenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintgetGLItem_Result> { }
    public interface ISchedulingCalcMasterGLCodeItemCodeRepository : IGenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintOPGLSave_Result> { }
    public interface ISchedulingCalcMasterGLCodeItemCodeAUDRepository : IGenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintOPGLSave_Result> { }
    public interface ISchedulingCalcMasterGLCodeSearchGLCodeforAddRepository: IGenericSPRepository<SchedulingCalcMasterGLCodeEntity, npc_sp_stg_HVARMaintgetGLItem_Result> { }
}

