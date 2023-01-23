using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLFinancialInterestRate : IBLFinancialInterestRate
    {
        private readonly IFinancialInterestRateSearchRepository _financalInterestRateSearchRepository;
        private readonly IFinancialInterestRateDetailRepository _financialInterestRateDetailRepository;
        private readonly IFinancialInterestRateUpdateDetailRepository _financialInterestRateUpdateDetailRepository;
        private readonly IFinancialInterestRateNextDayRepository _financialInterestRateNextDayRepository;
        private readonly IFinancialInterestRateNextDayEditRepository _financialInterestRateNextDayEditRepository;
        public BLFinancialInterestRate(IFinancialInterestRateSearchRepository financalInterestRateSearchRepository,
            IFinancialInterestRateDetailRepository financialInterestRateDetailRepository,
            IFinancialInterestRateUpdateDetailRepository financialInterestRateUpdateDetailRepository,
            IFinancialInterestRateNextDayRepository financialInterestRateNextDayRepository,
            IFinancialInterestRateNextDayEditRepository financialInterestRateNextDayEditRepository)
        {
            _financalInterestRateSearchRepository = financalInterestRateSearchRepository;
            _financialInterestRateDetailRepository = financialInterestRateDetailRepository;
            _financialInterestRateUpdateDetailRepository = financialInterestRateUpdateDetailRepository;
            _financialInterestRateNextDayRepository = financialInterestRateNextDayRepository;
            _financialInterestRateNextDayEditRepository = financialInterestRateNextDayEditRepository;
        }

        public List<InterestRateEntity> SearchInterestRate(InterestRateEntity searchContext, ExceptionMessage message)
        {
            object objParams = new
            {
                @Pfinancial_index_cd = searchContext.FinancialIndexId,
                @Pindex_rate_freq_cd = searchContext.RateFrequencyId,
                @Pindex_rate_source_cd = searchContext.RateSourceId,
                @Pday_id = searchContext.DayId

            };
            MainViewModel<InterestRateEntity> modelData = _financalInterestRateSearchRepository.GetSPData(objParams, true, message);
            return modelData.EntityList;
        }
        public InterestRateEntity GetInterestRateDetail(InterestRateBase searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pfinancial_index_common_cd = searchContext.FinancialIndexId,
                @Pindex_rate_freq_common_cd = searchContext.RateFrequencyId,
                @Pindex_rate_source_cd = searchContext.RateSourceId,
                @Pday_id = searchContext.DayId
            };
            MainViewModel<InterestRateEntity> ModelData = _financialInterestRateDetailRepository.GetSPData(objparams, true, message);
            if (ModelData!=null && ModelData.EntityList!=null && ModelData.EntityList.Count>0)
                ModelData.EntityList[0].DayId = searchContext.DayId;
            return ModelData.EntityList[0];
        }
        public void AddInterestRateDetail(InterestRateEntity entity, ExceptionMessage message)
        {
            object objparams = SaveUpdateParams(entity, BusinessUtilities.Add);
            MainViewModel<InterestRateEntity> ModelData = _financialInterestRateUpdateDetailRepository.SaveUpdateDeleteSPData(objparams, true, message);

        }
        public InterestRateEntity UpdateInterestRateDetail(InterestRateEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<InterestRateEntity> ModelData = _financialInterestRateUpdateDetailRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;

        }
        private object SaveUpdateParams(InterestRateEntity entity, char action)
        {
            object objparams = new
            {
                @Pfinancial_index_cd = entity.FinancialIndexId,
                @PIndex_rate_freq_cd = entity.RateFrequencyId,
                @PIndex_rate_source_cd = entity.RateSourceId,
                @PIndex_rate = entity.Rate,
                @Pday_id = entity.DayId,
                @PAction = action

            };
            return objparams;
        }
        public InterestRateEntity GetFinancialInterestRateNextDay(InterestRateEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pfinancial_index = searchContext.FinancialIndexId,
                @Pindex_rate_freq = searchContext.RateFrequencyId,
                @Pindex_rate_source = searchContext.RateSourceId
            };
            MainViewModel<InterestRateEntity> ModelData = _financialInterestRateNextDayRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : new InterestRateEntity();
        }
        public InterestRateEntity GetFinancialInterestRateNextDayEdit(InterestRateEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pfinancial_index = searchContext.FinancialIndexId,
                @Pindex_rate_freq = searchContext.RateFrequencyId,
                @Pindex_rate_source = searchContext.RateSourceId,
                @PDayId = searchContext.DayId,
                @PIntRate = searchContext.Rate
            };
            MainViewModel<InterestRateEntity> ModelData = _financialInterestRateNextDayEditRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : new InterestRateEntity(); ;
        }


    }
}
