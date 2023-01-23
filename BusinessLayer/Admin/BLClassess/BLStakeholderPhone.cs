using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLStakeholderPhone : IBLStakeholderPhone
    {
        private readonly IStakeholderPhoneDetailRepository _StakeholderPhoneDetailRepository;
        private readonly IStakeholderCommonDetailRepository _StakeholderCommonDetailRepository;
        private readonly IStakeholderPhoneDetailAUDRepository _StakeholderPhoneDetailAUDRepository;
        public BLStakeholderPhone(IStakeholderPhoneDetailRepository StakeholderPhoneDetailRepository,
             IStakeholderCommonDetailRepository StakeholderCommonDetailRepository,
             IStakeholderPhoneDetailAUDRepository StakeholderPhoneDetailAUDRepository)
        {
            _StakeholderPhoneDetailRepository = StakeholderPhoneDetailRepository;
            _StakeholderCommonDetailRepository = StakeholderCommonDetailRepository;
            _StakeholderPhoneDetailAUDRepository = StakeholderPhoneDetailAUDRepository;
        }
        public StakeholderPhoneEntity GetStakeholderPhoneDetails(StakeholderPhoneEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PPhid = searchContext.PhoneId

            };
            MainViewModel<StakeholderPhoneEntity> ModelData = _StakeholderPhoneDetailRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }
        public List<StakeholderPhoneEntity> GetStakeHolderCommonDetail(StakeholderPhoneEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pstkid = searchContext.StakeholderId,
                @Pstkroleid = searchContext.StakeholderRoleId,
                @Pchk = searchContext.Check,
                @Prolecd = searchContext.StakeholderRoleDes
            };
            MainViewModel<StakeholderPhoneEntity> ModelData = _StakeholderCommonDetailRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }       
        public void NewStakeholderPhoneDetail(StakeholderPhoneEntity searchContext, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Add);
            MainViewModel<StakeholderPhoneEntity> ModelData = _StakeholderPhoneDetailAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }
        public void DeleteStakeHolderPhoneThroughEntity(StakeholderPhoneEntity deleteEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete);
            MainViewModel<StakeholderPhoneEntity> ModelData = _StakeholderPhoneDetailAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }
        public StakeholderPhoneEntity UpdateStakeholderPhoneDetail(StakeholderPhoneEntity searchContext, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Edit);
            MainViewModel<StakeholderPhoneEntity> ModelData = _StakeholderPhoneDetailAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(StakeholderPhoneEntity searchContext, char add)
        {
            object objparams = new
            {
                @PStkid = searchContext.StakeholderId,
                @Pstkroleid = searchContext.StakeholderRoleId,
                @Pphid = searchContext.PhoneId,
                @Pdomestic_ind = searchContext.DomesticIndicator,
                @Phtype = searchContext.PhoneTypeId,
                @Pnbr = searchContext.DomesticIndicator ? searchContext.DomesticPhoneNumber : searchContext.ForeignPhoneNumber,
                @Pmakedefault = searchContext.DefaultIndicator,
                @Poldroleid = searchContext.OldRoleId,
                @PAction = add
            };
            return objparams;
        }
    }
}
