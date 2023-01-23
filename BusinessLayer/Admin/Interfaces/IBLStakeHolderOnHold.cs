using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLStakeHolderOnHold
    {
        List<StakeHolderOnHoldGridModel> GetStakeHolderOnHoldHistory(StakeHolderOnHoldEntity searchContext, ExceptionMessage message);
        StakeHolderOnHoldActiveDates GetStakeHolderActiveDates(StakeHolderOnHoldEntity searchContext, ExceptionMessage message);
        StakeHolderOnHoldEntity GetStakeHolderOnHoldDetails(StakeHolderOnHoldEntity searchContext, ExceptionMessage message);
        void AddStakeHolderOnHoldDetail(StakeHolderOnHoldEntity entity, ExceptionMessage message);
        StakeHolderOnHoldEntity UpdateStakeHolderOnHoldDetail(StakeHolderOnHoldEntity entity, ExceptionMessage message);
        StakeHolderExtendNextPeriodEnd GetStakeHolderOnHoldExtendNextPeriodEndDates(StakeHolderOnHoldEntity searchContext, ExceptionMessage message);
        List<StakeHolderOnHoldDetails> GetStakeHolderOnHoldExtendDetails(StakeHolderOnHoldEntity entity, ExceptionMessage message);
        StakeHolderOnHoldEntity UpdateOnHoldExtendDetail(StakeHolderOnHoldEntity updateEntity, ExceptionMessage message);
        StakeHolderOnHoldDetails GetStakeHolderOnHoldReleaseDetails(StakeHolderOnHoldEntity entity, ExceptionMessage message);
        
        List<StakeHolderOnHoldDetails> GetStakeHolderReleaseDetailsList(StakeHolderOnHoldEntity searchContext, ExceptionMessage message);
        StakeHolderOnHoldEntity UpdateOnHoldReleaseDetail(StakeHolderOnHoldEntity entity, ExceptionMessage message);
        StakeHolderOnHoldEntity UpdateOnHoldReinstateDetail(StakeHolderOnHoldEntity entity, ExceptionMessage message);
    }

}

