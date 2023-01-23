using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
   
    public interface IStakeHolderRoleRepository : IGenericSPRepository<StakeHolderRoleEntity, npc_sp_com_getstk_stkrole_Result> { }

    public interface IStakeHolderRoleAssignRepository : IGenericSPRepository<StakeHolderRoleEntity, npc_sp_com_getstk_roleassign_Result> { }

    public interface IStakeHolderRoleAssignAUDRepository : IGenericSPRepository<StakeHolderRoleEntity, npc_sp_com_getstk_roleassign_Result> { }

    public interface IStakeHolderRoleDetailRepository : IGenericSPRepository<StakeHolderRoleEntity, npc_sp_com_getstk_roledetail_Result> { }

    public interface IStakeHolderRoleDetailAUDRepository : IGenericSPRepository<StakeHolderRoleEntity, npc_sp_com_updstk_roledetail_Result> { }


}


