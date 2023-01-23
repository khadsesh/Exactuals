using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLStakeholderAddress : IBLStakeHolderAddress
    {
        private readonly IStakeholderAddressDetailRepository _StakeholderAddressDetailRepository;
        private readonly IStakeholderAddressDetailAUDRepository _StakeholderAddressDetailAUDRepository;

        public BLStakeholderAddress(IStakeholderAddressDetailRepository StakeholderAddressDetailRepository, IStakeholderAddressDetailAUDRepository StakeholderAddressDetailAUDRepository
            )
        {
            _StakeholderAddressDetailRepository = StakeholderAddressDetailRepository;
            _StakeholderAddressDetailAUDRepository = StakeholderAddressDetailAUDRepository;
        }

        public StakeHolderCommonDetailEntity GetStakeHolderAddressDetail(StakeHolderCommonDetailEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Paddrid = searchContext.addrId,
                @Prole_cd = searchContext.stkRoleCd
            };
            MainViewModel<StakeHolderCommonDetailEntity> ModelData = _StakeholderAddressDetailRepository.GetSPData(objparams, true,message);
            return ModelData.EntityList[0];
        }

        public StakeHolderCommonDetailEntity UpdateStakeholderAddressDetail(StakeHolderCommonDetailEntity searchContext, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Edit);
            MainViewModel<StakeHolderCommonDetailEntity> ModelData = _StakeholderAddressDetailAUDRepository.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }
        private object SetSaveUpdateParams(StakeHolderCommonDetailEntity searchContext, char add)
        {
            object objparams = new
            {
                @Paddrid  = searchContext.addrId,
                @PStkid = searchContext.pStkid,
                @Pstkroleid = searchContext.pStkRoleId,
                @Pdind = searchContext.domesticInd,
                @Ptype_cd=searchContext.addrType,
                @Paddr1 = searchContext.addr1,
                @Paddr2 = searchContext.addr2,
                @Paddr3 = searchContext.addr3,
                @Paddr4 = searchContext.addr4,
                @Pcity = searchContext.city,
                @Pdcd = searchContext.domesticStateCd,
                @Pfcd = searchContext.foreignState,
                @Pzip = searchContext.zip,
                @Pcountry = searchContext.country,
                @Pmakedefault = searchContext.defaultInd,
                @Poldroleid =searchContext.stkRoleId,
                @Paction = add
            };

            return objparams;

        }
        public void NewStakeholderAddressDetail(StakeHolderCommonDetailEntity searchContext, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Add);
            MainViewModel<StakeHolderCommonDetailEntity> ModelData = _StakeholderAddressDetailAUDRepository.SaveUpdateDeleteSPData(objparams, true,message);            
        }
        public void DeleteStakeHolderThroughEntity(StakeHolderCommonDetailEntity deleteEntity, ExceptionMessage message)
        {

            object objparams = SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete);
            MainViewModel<StakeHolderCommonDetailEntity> ModelData = _StakeholderAddressDetailAUDRepository.SaveUpdateDeleteSPData(objparams, true,message);
        }

    }
}
