using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IStakeHolderSearchRepository : IGenericSPRepository<StakeHolderEntity, npc_sp_com_getstk_stkhldr_Result> { }
    public interface IStakeHolderDetailRepository : IGenericSPRepository<StakeHolderEntity, npc_sp_com_getstk_hldrdetail_Result> { }
    public interface IStakeHolderVendorRepository : IGenericSPRepository<StakeHolderEntity, npc_sp_com_getstk_vendorid_Result> { }
    public interface IStakeHolderDetailAUDRepository: IGenericSPRepository<StakeHolderEntity, npc_sp_com_updstk_hldrdetail_Result> { }

    public interface IStakeholderCommonDetailRepository : IGenericSPRepository<StakeholderPhoneEntity, npc_sp_com_getstk_commondetail_Result> { }
    public interface IStakeholderAddressRepository : IGenericSPRepository<StakeHolderCommonDetailEntity, npc_sp_com_getstk_commondetail_Result> { }
    public interface IStakeholderAddressDetailRepository : IGenericSPRepository<StakeHolderCommonDetailEntity, npc_sp_com_getstk_addrdetail_Result> { }
    public interface IStakeholderAddressDetailAUDRepository:IGenericSPRepository<StakeHolderCommonDetailEntity, npc_sp_com_updstk_addrdetail_Result> { }
    public interface IStakeholderPhoneDetailRepository:IGenericSPRepository<StakeholderPhoneEntity, npc_sp_com_getstk_phonedetail_Result> { }
    public interface IStakeholderPhoneDetailAUDRepository : IGenericSPRepository<StakeholderPhoneEntity, npc_sp_com_updstk_phonedetail_Result> { }
    public interface IStakeholderEmailRepository : IGenericSPRepository<StakeHolderEmailEntity, npc_sp_com_getstk_commondetail_Result> { }
    public interface IStakeholderEmailDetailRepository : IGenericSPRepository<StakeHolderEmailEntity, npc_sp_com_getstk_emaildetail_Result> { }
    public interface IStakeholderEmailDetailAUDRepository : IGenericSPRepository<StakeHolderEmailEntity, npc_sp_com_updstk_emaildetail_Result> { }
    public interface IStakeholderAddressListRepository : IGenericSPRepository<StakeHolderCommonDetailEntity, npc_sp_com_getfly_stkaddrlst_Result> { }
}


