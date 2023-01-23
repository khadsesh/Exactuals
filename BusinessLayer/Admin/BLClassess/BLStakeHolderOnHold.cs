using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLStakeHolderOnHold : IBLStakeHolderOnHold
    {
        private readonly IStakeHolderOnHoldSearchRepository _stakeHolderOnHoldSearchRepository;
        private readonly IStakeHolderOnHoldActiveDatesRepository _stakeHolderOnHoldActiveDatesRepository;
        private readonly IStakeHolderOnHoldDetailRepository _stakeHolderOnHoldDetailRepository;
        private readonly IStakeHolderOnHoldUpdateRepository _stakeHolderOnHoldUpdateRepository;
        private readonly IStakeHolderOnHoldExtendNextPeriodEndRepository _stakeHolderOnHoldExtendNextPeriodEndRepository;
        private readonly IStakeHolderOnHoldExtendDetailsRepository _stakeHolderOnHoldExtendDetailsRepository;
        private readonly IStakeHolderOnHoldUpdateExtendDetailsRepository _stakeHolderOnHoldUpdateExtendDetailsRepository;
        private readonly IStakeHolderOnHoldReleaseDetailsRepository _stakeHolderOnHoldReleaseDetailsRepository;
        private readonly IStakeHolderOnHoldReleaseListRepository _stakeHolderOnHoldReleaseListRepository;
        private readonly IStakeHolderOnHoldUpdateReleaseDetailsRepository _stakeHolderOnHoldUpdateReleaseDetailsRepository;
        private readonly IStakeHolderOnHoldUpdateReinstateDetailsRepository _stakeHolderOnHoldUpdateReinstateDetailsRepository;
        public BLStakeHolderOnHold(IStakeHolderOnHoldSearchRepository stakeHolderOnHoldSearchRepository,
            IStakeHolderOnHoldActiveDatesRepository stakeHolderOnHoldActiveDatesRepository,
            IStakeHolderOnHoldDetailRepository stakeHolderOnHoldDetailRepository,
            IStakeHolderOnHoldUpdateRepository stakeHolderOnHoldUpdateRepository,
            IStakeHolderOnHoldExtendNextPeriodEndRepository stakeHolderOnHoldExtendNextPeriodEndRepository,
            IStakeHolderOnHoldExtendDetailsRepository stakeHolderOnHoldExtendDetailsRepository,
            IStakeHolderOnHoldUpdateExtendDetailsRepository stakeHolderOnHoldUpdateExtendDetailsRepository,
            IStakeHolderOnHoldReleaseDetailsRepository stakeHolderOnHoldReleaseDetailsRepository,
            IStakeHolderOnHoldReleaseListRepository stakeHolderOnHoldReleaseListRepository,
            IStakeHolderOnHoldUpdateReleaseDetailsRepository stakeHolderOnHoldUpdateReleaseDetailsRepository,
            IStakeHolderOnHoldUpdateReinstateDetailsRepository stakeHolderOnHoldUpdateReinstateDetailsRepository
           )
        {
            _stakeHolderOnHoldSearchRepository = stakeHolderOnHoldSearchRepository;
            _stakeHolderOnHoldActiveDatesRepository = stakeHolderOnHoldActiveDatesRepository;
            _stakeHolderOnHoldDetailRepository = stakeHolderOnHoldDetailRepository;
            _stakeHolderOnHoldUpdateRepository = stakeHolderOnHoldUpdateRepository;
            _stakeHolderOnHoldExtendNextPeriodEndRepository = stakeHolderOnHoldExtendNextPeriodEndRepository;
            _stakeHolderOnHoldExtendDetailsRepository = stakeHolderOnHoldExtendDetailsRepository;
            _stakeHolderOnHoldUpdateExtendDetailsRepository = stakeHolderOnHoldUpdateExtendDetailsRepository;          
            _stakeHolderOnHoldReleaseDetailsRepository = stakeHolderOnHoldReleaseDetailsRepository;
            _stakeHolderOnHoldReleaseListRepository = stakeHolderOnHoldReleaseListRepository;
            _stakeHolderOnHoldUpdateReleaseDetailsRepository = stakeHolderOnHoldUpdateReleaseDetailsRepository;
            _stakeHolderOnHoldUpdateReinstateDetailsRepository = stakeHolderOnHoldUpdateReinstateDetailsRepository;
        }
        public List<StakeHolderOnHoldGridModel> GetStakeHolderOnHoldHistory(StakeHolderOnHoldEntity searchContext, ExceptionMessage message)
        {
            object objParams = new
            {
                @Pcontract_group_id = searchContext.ContractGroupId,
                @Pcontract_id = searchContext.ContractId,
                @Pstk_id = searchContext.StakeHolderId,
                @Pday_id = searchContext.DayId,
                @Preason_cd = searchContext.ReasonId,
                @Pcontract_hold = searchContext.ContractHold ? "C" : null,
                @Ppayee_hold = searchContext.PayeeHold ? "P" : null,
                @Pstk_hold = searchContext.StakeHolderHold ? "S" : null,
                @Pactive_only = searchContext.ActiveIndicator ? (object)1 : DBNull.Value,
                @Psummary_only = searchContext.SummaryIndicator ? 1 : 0,
                @Ppart_group_type_cd = searchContext.GroupTypeId == 0 ? null : searchContext.GroupTypeId
            };
            MainViewModel<StakeHolderOnHoldGridModel> modelData = _stakeHolderOnHoldSearchRepository.GetSPData(objParams, true, message);
            return modelData.EntityList;
        }


        public StakeHolderOnHoldActiveDates GetStakeHolderActiveDates(StakeHolderOnHoldEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pstk_id = searchContext.StakeHolderId,
                @Paddress_id = searchContext.AddressId
            };
            MainViewModel<StakeHolderOnHoldActiveDates> ModelData = _stakeHolderOnHoldActiveDatesRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : new StakeHolderOnHoldActiveDates();
        }
        public StakeHolderOnHoldEntity GetStakeHolderOnHoldDetails(StakeHolderOnHoldEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Phold_id = searchContext.ParentHoldId
            };
            MainViewModel<StakeHolderOnHoldEntity> ModelData = _stakeHolderOnHoldDetailRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }
        public void AddStakeHolderOnHoldDetail(StakeHolderOnHoldEntity entity, ExceptionMessage message)
        {
            object objparams = SaveUpdateParams(entity, BusinessUtilities.Add);
            MainViewModel<StakeHolderOnHoldEntity> ModelData = _stakeHolderOnHoldUpdateRepository.SaveUpdateDeleteSPData(objparams, true, message);

        }
        public StakeHolderOnHoldEntity UpdateStakeHolderOnHoldDetail(StakeHolderOnHoldEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<StakeHolderOnHoldEntity> ModelData = _stakeHolderOnHoldUpdateRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;

        }
        private object SaveUpdateParams(StakeHolderOnHoldEntity entity, char action)
        {
            object objparams = new
            {
                @Phold_id = entity.ParentHoldId,
                @Phold_ind = entity.HoldType,
                @Pstk_id = entity.StakeHolderId,
                @Paddress_id = entity.AddressId,
                @Pcontract_id = entity.ContractId,
                @Ppayee_id = entity.PayeeId,
                @Pconversion_hold_amt = entity.AmountOnHold,
                @Pday_dt =Convert.ToDateTime(entity.PeriodEnd.Substring(0,10)).ToString("MM/dd/yyyy"),
                @Phold_reason_cd = entity.ReasonId,
                @Phold_comments = entity.Comments,
                @PAction = action

            };
            return objparams;
        }
        public StakeHolderExtendNextPeriodEnd GetStakeHolderOnHoldExtendNextPeriodEndDates(StakeHolderOnHoldEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Phold_id = searchContext.ParentHoldId
            };
            MainViewModel<StakeHolderExtendNextPeriodEnd> ModelData = _stakeHolderOnHoldExtendNextPeriodEndRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : new StakeHolderExtendNextPeriodEnd();
        }
        public List<StakeHolderOnHoldDetails> GetStakeHolderOnHoldExtendDetails(StakeHolderOnHoldEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Phold_id_str = entity.FormattedHoldId
            };
            MainViewModel<StakeHolderOnHoldDetails> modelData = _stakeHolderOnHoldExtendDetailsRepository.GetSPData(objparams, true, message);
            return modelData.EntityList;
        }
        public StakeHolderOnHoldEntity UpdateOnHoldExtendDetail(StakeHolderOnHoldEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Phold_str = updateEntity.FormattedHoldId
            };
            MainViewModel<StakeHolderOnHoldEntity> ModelData = _stakeHolderOnHoldUpdateExtendDetailsRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }
        public StakeHolderOnHoldDetails GetStakeHolderOnHoldReleaseDetails(StakeHolderOnHoldEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Phold_id = searchContext.ParentHoldId
            };
            MainViewModel<StakeHolderOnHoldDetails> ModelData = _stakeHolderOnHoldReleaseDetailsRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : new StakeHolderOnHoldEntity();
        }
        public List<StakeHolderOnHoldDetails> GetStakeHolderReleaseDetailsList(StakeHolderOnHoldEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Phold_id = searchContext.ParentHoldId,
                @Pday_id = searchContext.DayId
            };
            MainViewModel<StakeHolderOnHoldDetails> ModelData = _stakeHolderOnHoldReleaseListRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }
        public StakeHolderOnHoldEntity UpdateOnHoldReleaseDetail(StakeHolderOnHoldEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Phold_id = updateEntity.ParentHoldId,
                @Prelease_day_id = updateEntity.DayId
            };
            MainViewModel<StakeHolderOnHoldEntity> ModelData = _stakeHolderOnHoldUpdateReleaseDetailsRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }
        public StakeHolderOnHoldEntity UpdateOnHoldReinstateDetail(StakeHolderOnHoldEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Phold_id = updateEntity.ParentHoldId
            };
            MainViewModel<StakeHolderOnHoldEntity> ModelData = _stakeHolderOnHoldUpdateReinstateDetailsRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }
    }
}
