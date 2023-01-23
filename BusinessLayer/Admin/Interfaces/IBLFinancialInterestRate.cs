using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLFinancialInterestRate
    {
        List<InterestRateEntity> SearchInterestRate(InterestRateEntity searchContext, ExceptionMessage message);
        InterestRateEntity GetInterestRateDetail(InterestRateBase searchContext, ExceptionMessage message);
        void AddInterestRateDetail(InterestRateEntity entity, ExceptionMessage message);
        InterestRateEntity UpdateInterestRateDetail(InterestRateEntity updateEntity, ExceptionMessage message);
        InterestRateEntity GetFinancialInterestRateNextDay(InterestRateEntity searchContext, ExceptionMessage message);
        InterestRateEntity GetFinancialInterestRateNextDayEdit(InterestRateEntity searchContext, ExceptionMessage message);
    }
}
