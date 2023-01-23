using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLStakeHolderRole : IBLStakeHolderRole
    {
        private readonly IStakeHolderRoleRepository _StakeHolderRoleRepo;
        private readonly IStakeHolderRoleAssignRepository _StakeHolderRoleAssignRepo;
        private readonly IStakeHolderRoleAssignAUDRepository _StakeHolderRoleAssignAUDRepo;
        private readonly IStakeHolderRoleDetailRepository _StakeHolderRoleDetailRepo;
        private readonly IStakeHolderRoleDetailAUDRepository _StakeHolderRoleDetailAUDRepo;
        public BLStakeHolderRole(
            IStakeHolderRoleRepository StakeHolderRoleRepo,
            IStakeHolderRoleAssignRepository StakeHolderRoleAssignRepo,
            IStakeHolderRoleAssignAUDRepository StakeHolderRoleAssignAUDRepo,
            IStakeHolderRoleDetailRepository StakeHolderRoleDetailRepo,
            IStakeHolderRoleDetailAUDRepository StakeHolderRoleDetailAUDRepo
            )
        {
            _StakeHolderRoleRepo = StakeHolderRoleRepo;
            _StakeHolderRoleAssignRepo = StakeHolderRoleAssignRepo;
            _StakeHolderRoleAssignAUDRepo = StakeHolderRoleAssignAUDRepo;
            _StakeHolderRoleDetailRepo = StakeHolderRoleDetailRepo;
            _StakeHolderRoleDetailAUDRepo = StakeHolderRoleDetailAUDRepo;
        }

        public List<StakeHolderRoleEntity> GetStakeHolderRoles(StakeHolderRoleEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pstkid = searchContext.StakeHolderId
            };
            MainViewModel<StakeHolderRoleEntity> ModelData = _StakeHolderRoleRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public List<StakeHolderRoleEntity> GetStakeHolderRoleAssigned(StakeHolderRoleEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pstkid = searchContext.StakeHolderId
            };
            MainViewModel<StakeHolderRoleEntity> ModelData = _StakeHolderRoleAssignRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public void AddRemoveStakeHolderRoleAssign(List<StakeHolderRoleEntity> lstStakeHolderRoleEntity, ExceptionMessage message)
        {
            lstStakeHolderRoleEntity.ForEach(stakeholderEntity =>
            {
                object objparams = new
                {
                    @PStkid = stakeholderEntity.StakeHolderId,
                    @PAStkrolecd = stakeholderEntity.AssignRoleCode,
                    @PUStkrolecd = stakeholderEntity.UnAssignRoleCode
                };
                MainViewModel<StakeHolderRoleEntity> ModelData = _StakeHolderRoleAssignAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            });

        }

        public StakeHolderRoleEntity GetStakeHolderRoleDetail(StakeHolderRoleEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PStkid = searchContext.StakeHolderId,
                @Pstkroleid = searchContext.StakeHolderRoleId,

            };
            MainViewModel<StakeHolderRoleEntity> ModelData = _StakeHolderRoleDetailRepo.GetSPData(objparams, true, message);
            ModelData.EntityList[0].StakeHolderId = searchContext.StakeHolderId;
            ModelData.EntityList[0].StakeHolderRoleId = searchContext.StakeHolderRoleId;
            return ModelData.EntityList[0];
        }

        public StakeHolderRoleEntity UpdateStakeHolderRoleDetail(StakeHolderRoleEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pstkid = searchContext.StakeHolderId,
                @Pstkroleid = searchContext.StakeHolderRoleId,
                @Plogoname = searchContext.LogoName.ToDatabaseValue(),
                @Pcontact_nm = searchContext.ContactName.ToDatabaseValue(),
                @Pdef_tax_auth = searchContext.TaxAuthorityCodeDefault,
                @Pdef_pay = searchContext.PaymentMethodCodeDefault > 0 ? searchContext.PaymentMethodCodeDefault : (object) DBNull.Value ,
                @Pwire_aba_nbr = searchContext.WireAbaNbr.ToDatabaseValue(),
                @Pdef_amt = searchContext.PaymentDeliveryCodeDefault > 0 ? searchContext.PaymentDeliveryCodeDefault : (object) DBNull.Value ,
                @Pminorind = searchContext.MinorIndicator,
                @Pforeignind = searchContext.ForeignEntityIndicator,
                @Pminor_age_dt = searchContext.MinorDateOfMaturity.ToDatabaseValue(),
                @Pguild_cd = searchContext.GuildCode,
                @PAction = BusinessUtilities.Edit
            };
            MainViewModel<StakeHolderRoleEntity> ModelData = _StakeHolderRoleDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);

            return ModelData.Entity;
        }
    }
}
