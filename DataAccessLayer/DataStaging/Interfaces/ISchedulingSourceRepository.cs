using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;

namespace DataAccessLayer.DataStaging.Interfaces
{
    public interface ISchedulingSourceRepository : IGenericSPRepository<SchedulingSourceGridModel, npc_sp_stg_getsrc_source_Result> { }
    public interface ISchedulingSourceDetailRepository : IGenericSPRepository<SchedulingSourceDetails, npc_sp_stg_getsrc_srcdetail_Result> { }
    public interface ISchedulingSourceAUDRepository : IGenericSPRepository<SchedulingSourceDetails, npc_sp_stg_updsrc_srcdetail_Result> { }

    public interface ISchedulingSourceLayoutRepository : IGenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_getsrc_lytlst_Result> { }
    public interface ISchedulingSourceLayoutDetailRepository : IGenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_getsrc_lytdetail_Result> { }
    public interface ISchedulingSourceLayoutAUDRepository : IGenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_updsrc_lytdetail_Result> { }

    public interface ISchedulingSourceLayoutSequenceRepository : IGenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_getsrc_lytseqlst_Result> { }
    public interface ISchedulingSourceLayoutSequenceDetailRepository : IGenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_getsrc_lytseqdetail_Result> { }
    public interface ISchedulingSourceLayoutSequenceAUDRepository : IGenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_updsrc_lytseqdetail_Result> { }
    public interface ISchedulingSourceLayoutReSequenceRepository : IGenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_updsrc_lytreseq_Result> { }

    public interface ISchedulingSourceNotifyRepository : IGenericSPRepository<SchedulingSourceNotifyEntity, npc_sp_stg_getsrc_notifylist_Result> { }
    public interface ISchedulingSourceNotifyDetailRepository : IGenericSPRepository<SchedulingSourceNotifyEntity, npc_sp_stg_getsrc_notifydetail_Result> { }
    public interface ISchedulingSourceNotifyAUDRepository : IGenericSPRepository<SchedulingSourceNotifyEntity, npc_sp_stg_updsrc_notifydetail_Result> { }

    public interface ISchedulingSourceScheduleRepository : IGenericSPRepository<SchedulingSourceScheduleEntity, npc_sp_stg_getsrc_schedlist_Result> { }
    public interface ISchedulingSourceScheduleDetailRepository : IGenericSPRepository<SchedulingSourceScheduleEntity, npc_sp_stg_getsrc_scheddetail_Result> { }
    public interface ISchedulingSourceScheduleAUDRepository : IGenericSPRepository<SchedulingSourceScheduleEntity, npc_sp_stg_updsrc_scheddetail_Result> { }
}
