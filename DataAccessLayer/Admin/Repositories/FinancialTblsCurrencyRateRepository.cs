using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{

    public class FinancialTblsCurrencyRateRepository : GenericSPRepository<FinancialTblsCurrencyRateEntity, npc_sp_com_getfin_excratelst_Result>, IFinancialTblsCurrencyRateRepository
    {
        public FinancialTblsCurrencyRateRepository() : base(AdminProcNames.FinancialTblsCurrencyRateRepository)
        {

        }

        protected override List<FinancialTblsCurrencyRateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_excratelst_Result> spResult)
        {
            List<FinancialTblsCurrencyRateEntity> objCurrencyRateEntity = new List<FinancialTblsCurrencyRateEntity>();
            objCurrencyRateEntity = spResult.Select(a => new FinancialTblsCurrencyRateEntity
            {
                CommonCode = a.common_cd,
                Currencycode = a.crcy_cd,
                DayId = a.day_id,
                EffectiveDate = a.effective_date,
                ExpirationDate = a.expiration_date,
                SystemCodeDescription = a.system_code_desc,
                UsdEquivalent = a.usd_equivalent,
                OtherCurrency = a.other_currency,
                ExchangeRateUnit = a.exchange_rate_unit
            }).ToList();
            return objCurrencyRateEntity;


        }

    }

    public class FinancialTblsCurrencyRateDetailRepository : GenericSPRepository<FinancialTblsCurrencyRateEntity, npc_sp_com_getfin_excratedetail_Result>, IFinancialTblsCurrencyRateDetailRepository
    {
        public FinancialTblsCurrencyRateDetailRepository() : base(AdminProcNames.FinancialTblsCurrencyRateDetailRepository)
        {

        }

        protected override List<FinancialTblsCurrencyRateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_excratedetail_Result> spResult)
        {
            List<FinancialTblsCurrencyRateEntity> objCurrencyRateEntity = new List<FinancialTblsCurrencyRateEntity>();
            objCurrencyRateEntity = spResult.Select(a => new FinancialTblsCurrencyRateEntity
            {
                CommonCode = a.common_cd,
                ExchangeRateFrequencyDescription = a.ExRateFreqDesc,
                OtherCurrency = a.other_currency,
                ExchangeRateSourceDescription = a.ExRateSrcDesc,
                UsdEquivalent = a.usd_equivalent,
                SystemCodeDescription = a.system_code_desc

            }).ToList();
            return objCurrencyRateEntity;
        }
    }

    public class FinancialTblsCurrencyRateDetailAUDRepository : GenericSPRepository<FinancialTblsCurrencyRateEntity, npc_sp_com_updfin_excratedetail_Result>, IFinancialTblsCurrencyRateDetailAUDRepository
    {
        public FinancialTblsCurrencyRateDetailAUDRepository() : base(AdminProcNames.FinancialTblsCurrencyRateDetailAUDRepository)
        {

        }
    }

    public class FinancialTblsCurrencyRateNextDayRepository : GenericSPRepository<FinancialTblsNextTableEntity, npc_sp_com_getfin_excratenextday_Result>, IFinancialTblsCurrencyRateNextDayRepository
    {
        public FinancialTblsCurrencyRateNextDayRepository() : base(AdminProcNames.FinancialTblsCurrencyRateNextDayRepository)
        {

        }

        protected override List<FinancialTblsNextTableEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_excratenextday_Result> spResult)
        {
            List<FinancialTblsNextTableEntity> objFinancialTblsNextTableEntity = new List<FinancialTblsNextTableEntity>();
            objFinancialTblsNextTableEntity = spResult.Select(a => new FinancialTblsNextTableEntity
            {
                DayId = a.day_id,
                conversionDate = a.conversion_date
            }).ToList();
            return objFinancialTblsNextTableEntity;
        }
    }
}







