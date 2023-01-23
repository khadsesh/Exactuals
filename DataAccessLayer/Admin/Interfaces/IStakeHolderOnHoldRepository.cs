using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{

    public interface IStakeHolderOnHoldSearchRepository : IGenericSPRepository<StakeHolderOnHoldGridModel, npc_sp_par_getset_con_onholdlst_Result> { };
    public interface IStakeHolderOnHoldActiveDatesRepository : IGenericSPRepository<StakeHolderOnHoldActiveDates, npc_sp_par_getset_con_onhold_stkactivedates_Result> { };
    public interface IStakeHolderOnHoldDetailRepository : IGenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_getset_con_onholddetail_Result> { };
    public interface IStakeHolderOnHoldUpdateRepository : IGenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_updset_con_onholddetail_Result> { };
    public interface IStakeHolderOnHoldExtendNextPeriodEndRepository : IGenericSPRepository<StakeHolderExtendNextPeriodEnd, npc_sp_par_getset_con_onhold_extend_nextperiodend_Result> { };
    public interface IStakeHolderOnHoldExtendDetailsRepository : IGenericSPRepository<StakeHolderOnHoldDetails, npc_sp_par_getset_con_onhold_extend_Result> { };
    public interface IStakeHolderOnHoldUpdateExtendDetailsRepository : IGenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_updset_con_onhold_extend_Result> { };
    public interface IStakeHolderOnHoldReleaseDetailsRepository : IGenericSPRepository<StakeHolderOnHoldDetails, npc_sp_par_getset_con_onhold_release_hdr_Result> { };
    public interface IStakeHolderOnHoldReleaseListRepository : IGenericSPRepository<StakeHolderOnHoldDetails, npc_sp_par_getset_con_onhold_release_lst_Result> { };
    public interface IStakeHolderOnHoldUpdateReleaseDetailsRepository : IGenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_updset_con_onhold_release_Result> { };
    public interface IStakeHolderOnHoldUpdateReinstateDetailsRepository : IGenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_updset_con_onhold_reinstate_Result> { };

}

