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
    public class BLStakeHolder : IBLStakeHolder
    {
        private readonly IStakeHolderSearchRepository _StakeHolderSearchRepo;
        private readonly IStakeHolderDetailRepository _StakeHolderDetailRepo;
        private readonly IStakeHolderVendorRepository _StakeHolderVendorRepo;
        private readonly IStakeHolderDetailAUDRepository _StakeHolderDetailAUDRepo;
        private readonly IStakeholderCommonDetailRepository _StakeholderCommonDetailRepository;
        private readonly IStakeholderAddressRepository _StakeholderAddressRepository;
        private readonly IStakeholderAddressListRepository _StakeholderAddressListRepository;

        public BLStakeHolder(
            IStakeHolderSearchRepository StakeHolderSearchRepo,
            IStakeHolderDetailRepository StakeHolderDetailRepo,
            IStakeHolderVendorRepository StakeHolderVendorRepo,
            IStakeHolderDetailAUDRepository StakeHolderDetailAUDRepo,
            IStakeholderCommonDetailRepository StakeholderCommonDetailRepository,
            IStakeholderAddressRepository StakeholderAddressRepository,
            IStakeholderAddressListRepository StakeholderAddressListRepository
            )
        {
            _StakeHolderSearchRepo = StakeHolderSearchRepo;
            _StakeHolderDetailRepo = StakeHolderDetailRepo;
            _StakeHolderVendorRepo = StakeHolderVendorRepo;
            _StakeHolderDetailAUDRepo = StakeHolderDetailAUDRepo;
            _StakeholderCommonDetailRepository = StakeholderCommonDetailRepository;
            _StakeholderAddressRepository = StakeholderAddressRepository;
            _StakeholderAddressListRepository = StakeholderAddressListRepository;
        }
        public List<StakeHolderEntity> SearchStakeHolder(StakeHolderEntity searchContext, ExceptionMessage message)
        {
            object objparams = GetSearchParams(searchContext);
            MainViewModel<StakeHolderEntity> ModelData = _StakeHolderSearchRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public StakeHolderEntity GetStakeHolderDetail(StakeHolderEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pstkid = searchContext.StakeHolderId };
            MainViewModel<StakeHolderEntity> ModelData = _StakeHolderDetailRepo.GetSPData(objparams, true, message);
            var result = ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null;
            result.TaxId = result.TaxId.ToTaxId();
            return result;
        }

        public List<StakeHolderEntity> GetVendorDetails(StakeHolderEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pstk_id = searchContext.StakeHolderId, @PType = searchContext.Type };
            MainViewModel<StakeHolderEntity> ModelData = _StakeHolderVendorRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        private object GetSearchParams(StakeHolderEntity searchContext)
        {
            object objparams = new
            {
                @PPStkHldID = searchContext.StakeHolderId,
                @PFName = searchContext.FirstName,
                @PLName = searchContext.LastName,
                @PMName = searchContext.MiddleName,
                @PBusName = searchContext.CorporateName,
                @PType = searchContext.Type != "0" ? searchContext.Type : (object)DBNull.Value,
                @PTaxID = searchContext.TaxId,
                @PTaxInd = searchContext.TaxIndicator,
                @Pproduct_id = searchContext.ProductId,
                @Pind = searchContext.Indicator,
                @PCaller = searchContext.Caller != null ? searchContext.Caller : "A",
                @PEmplId = searchContext.EmplClassId,
                @PSAPVendorId = searchContext.SapVendorId
            };
            return objparams;
        }

        public void AddStakeHolderDetail(StakeHolderEntity searchContext, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Add);
            MainViewModel<StakeHolderEntity> ModelData = _StakeHolderDetailAUDRepo.GetSPData(objparams, true, message, true);
        }

        public StakeHolderEntity UpdateStakeHolderDetail(StakeHolderEntity searchContext, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Edit);
            MainViewModel<StakeHolderEntity> ModelData = _StakeHolderDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(StakeHolderEntity searchContext, char add)
        {
            object objparams = new
            {
                @Pstkid = searchContext.StakeHolderId,
                @Pfname = searchContext.FirstName.ToDatabaseValue(),
                @Pmname = searchContext.MiddleName.ToDatabaseValue(),
                @Plname = searchContext.LastName.ToDatabaseValue(),
                @Pbname = searchContext.CorporateName.ToDatabaseValue(),
                @Pdod = searchContext.FormatedDateOfDeath,
                @taxid_type_cd = searchContext.TaxIdTypeCode,
                @taxid = searchContext.TaxId.ToDatabaseValue(),
                @PCorpind = searchContext.CorporateIndicator,
                @Pdir = searchContext.Dir,
                @sap_vendor_id = searchContext.SapVendorId.ToDatabaseValue(),
                @foreign_entity = searchContext.ForeignEntity,
                @non_ca_corp = searchContext.NonCalifCorp,
                @PAction = add,
                @PStmtDelMethod = searchContext.StatementDeliveryMethodCode
            };

            return objparams;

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
        public List<StakeHolderCommonDetailEntity> GetStakeHolderAddressDetail(StakeHolderCommonDetailEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pstkid = searchContext.pStkid,
                @Pstkroleid = searchContext.pStkRoleId,
                @Pchk = searchContext.pChk,
                @Prolecd = searchContext.pRolecd
            };
            MainViewModel<StakeHolderCommonDetailEntity> ModelData = _StakeholderAddressRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }
        public void DeleteStakeHolder(StakeHolderEntity stakeHolderEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(stakeHolderEntity, BusinessUtilities.Delete);
            MainViewModel<StakeHolderEntity> ModelData = _StakeHolderDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public List<StakeHolderCommonDetailEntity> GetStakeHolderAddressList(StakeHolderCommonDetailEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pstk_id = searchContext.pStkid,
                @Pstkroleid = searchContext.pStkRoleId,
            };
            MainViewModel<StakeHolderCommonDetailEntity> ModelData = _StakeholderAddressListRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }
    }
}
