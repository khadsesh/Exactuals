using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLFinancialTblsCurrencyRate : IBLFinancialTblsCurrencyRate
    {

        private readonly IFinancialTblsCurrencyRateRepository _FinancialTblsCurrencyRateRepo;
        private readonly IFinancialTblsCurrencyRateDetailRepository _FinancialTblsCurrencyRateDetailRepo;
        private readonly IFinancialTblsCurrencyRateDetailAUDRepository _FinancialTblsCurrencyRateDetailAUDRepo;
        private readonly IFinancialTblsCurrencyRateNextDayRepository _FinancialTblsCurrencyRateNextDayRepo;
        public BLFinancialTblsCurrencyRate
            (
             IFinancialTblsCurrencyRateRepository FinancialTblsCurrencyRateRepo,
             IFinancialTblsCurrencyRateDetailRepository FinancialTblsCurrencyRateDetailRepo,
             IFinancialTblsCurrencyRateDetailAUDRepository FinancialTblsCurrencyRateDetailAUDRepo,
             IFinancialTblsCurrencyRateNextDayRepository FinancialTblsCurrencyRateNextDayRepo
            )
        {
            _FinancialTblsCurrencyRateRepo = FinancialTblsCurrencyRateRepo;
            _FinancialTblsCurrencyRateDetailRepo = FinancialTblsCurrencyRateDetailRepo;
            _FinancialTblsCurrencyRateDetailAUDRepo = FinancialTblsCurrencyRateDetailAUDRepo;
            _FinancialTblsCurrencyRateNextDayRepo = FinancialTblsCurrencyRateNextDayRepo;
        }

        public void AddFinancialTablesCurrencyRate(FinancialTblsCurrencyRateEntity addedEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(addedEntity, BusinessUtilities.Add);
            MainViewModel<FinancialTblsCurrencyRateEntity> ModelData = _FinancialTblsCurrencyRateDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public FinancialTblsCurrencyRateEntity GetFinancialTablesCurrencyDetail(FinancialTblsCurrencyRateEntity FinancialTblsCurrencyRateEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Crcy_cd = FinancialTblsCurrencyRateEntity.Currencycode,
                @ExRateFreq = FinancialTblsCurrencyRateEntity.ExchangeRateFrequencyCode,
                @ExRateSrc = FinancialTblsCurrencyRateEntity.ExchangeRateSourceCode,
                @DayId = FinancialTblsCurrencyRateEntity.DayId
            };
            MainViewModel<FinancialTblsCurrencyRateEntity> ModelData = _FinancialTblsCurrencyRateDetailRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }

        public List<FinancialTblsCurrencyRateEntity> GetFinancialTablesCurrencyRates(FinancialTblsCurrencyRateEntity FinancialTblsCurrencyRateEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @ExRateFreq = FinancialTblsCurrencyRateEntity.ExchangeRateFrequencyCode,
                @ExRateSrc = FinancialTblsCurrencyRateEntity.ExchangeRateSourceCode,
                @DayId = FinancialTblsCurrencyRateEntity.DayId
            };
            MainViewModel<FinancialTblsCurrencyRateEntity> ModelData = _FinancialTblsCurrencyRateRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public FinancialTblsNextTableEntity GetNextDateInterval(FinancialTblsCurrencyRateEntity FinancialTblsCurrencyRateEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @ExRateFreq = FinancialTblsCurrencyRateEntity.ExchangeRateFrequencyCode,
                @ExRateSrc = FinancialTblsCurrencyRateEntity.ExchangeRateSourceCode,
            };
            MainViewModel<FinancialTblsNextTableEntity> ModelData = _FinancialTblsCurrencyRateNextDayRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }

        public FinancialTblsCurrencyRateEntity UpdateFinancialTablesCurrencyRate(FinancialTblsCurrencyRateEntity updatedEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updatedEntity, BusinessUtilities.Edit);
            MainViewModel<FinancialTblsCurrencyRateEntity> ModelData = _FinancialTblsCurrencyRateDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(FinancialTblsCurrencyRateEntity newEntity, char action)
        {
            object objparams = new
            {
                @ExRtFreqCd = newEntity.ExchangeRateFrequencyCode,
                @ExRateSrcCd = newEntity.ExchangeRateSourceCode,
                @DayId = newEntity.DayId,
                @CrcyCd = newEntity.Currencycode,
                @UsdToOther = newEntity.UsdEquivalent,
                @Action = action
            };

            return objparams;
        }
    }
}
