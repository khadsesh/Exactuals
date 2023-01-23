using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface ISetupStatusListRepository : IGenericSPRepository<SetupStatusGridModel, npc_sp_res_getset_statusser_obligation_Result> { }
    public interface ISetupStatusDetailRepository : IGenericSPRepository<SetupStatusEntity, npc_sp_res_getset_statusSer_Result> { }
    public interface ISetupStatusAUDRepository : IGenericSPRepository<SetupStatusEntity, npc_sp_res_updset_status_Result> { }
    public interface ISetupStatusGuildDetailRepository : IGenericSPRepository<SetupStatusGuildDetailEntity, npc_sp_res_getset_statusser_oblig_guild_Result> { }
    public interface ISetupStatusGuildR2MDetailRepository : IGenericSPRepository<SetupStatusGuildR2MEntity, npc_sp_res_getset_statusser_oblig_guildgridDtl_Result> { }
    public interface ISetupStatusNavigateProductRepository : IGenericSPRepository<SetupStatusEntity, npc_sp_res_getprd_navigate_Result> { }
    public interface ISetupStatusGuildDetailUpdateRepository : IGenericSPRepository<SetupStatusEntity, npc_sp_res_updset_status_guild_Result> { }
}