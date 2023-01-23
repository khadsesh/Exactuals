using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;


namespace DataAccessLayer.Admin.Repositories
{
    public class FinancialInterestRateSearchRepository : GenericSPRepository<InterestRateEntity, npc_sp_com_getfin_intratelst_Result>, IFinancialInterestRateSearchRepository
    {
        public FinancialInterestRateSearchRepository() : base(AdminProcNames.FinancialInterestRateSearchRepository)
        {
        }
        protected override List<InterestRateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_intratelst_Result> spResult)
        {
            List<InterestRateEntity> objInterestRateEntity = new List<InterestRateEntity>();
            objInterestRateEntity = spResult.Select(a => new InterestRateEntity
            {
                ExpirationDate = a.expiration_date,
                EffectiveDate = a.effective_date,
                DayId = a.day_id,
                Rate = a.No_column_name1
            }).ToList();
            return objInterestRateEntity;
        }
    }
    public class FinancialInterestRateDetailRepository : GenericSPRepository<InterestRateEntity, npc_sp_com_getfin_intratedetail_Result>, IFinancialInterestRateDetailRepository
    {
        public FinancialInterestRateDetailRepository() : base(AdminProcNames.FinancialInterestRateDetailRepository)
        {
        }
        protected override List<InterestRateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_intratedetail_Result> spResult)
        {
            List<InterestRateEntity> objInterestRateEntity = new List<InterestRateEntity>();
            objInterestRateEntity = spResult.Select(a => new InterestRateEntity
            {
                FinancialIndexId = a.financial_index_common_cd,
                RateFrequencyId = a.index_rate_freq_common_cd,
                RateSourceId = a.index_rate_source_common_code,
                Period = a.starting_period,
                Rate = a.index_rate,
                Createdby = a.created_by,
                CreatedDate = a.created_dt,
                RevisedBy = a.revised_by,
                RevisedDate = a.revised_dt
            }).ToList();
            return objInterestRateEntity;
        }
    }
    public class FinancialInterestRateUpdateDetailRepository : GenericSPRepository<InterestRateEntity, npc_sp_com_updfin_intratedetail_Result>, IFinancialInterestRateUpdateDetailRepository
    {
        public FinancialInterestRateUpdateDetailRepository() : base(AdminProcNames.FinancialInterestRateUpdateDetailRepository)
        {
        }
    }
    public class FinancialInterestRateNextDayRepository : GenericSPRepository<InterestRateEntity, npc_sp_com_getfin_intratenextday_Result>, IFinancialInterestRateNextDayRepository
    {
        public FinancialInterestRateNextDayRepository() : base(AdminProcNames.FinancialInterestRateNextDay)
        {
        }
        protected override List<InterestRateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_intratenextday_Result> spResult)
        {
            List<InterestRateEntity> objInterestRateEntity = new List<InterestRateEntity>();
            objInterestRateEntity = spResult.Select(a => new InterestRateEntity
            {
                DayId = a.col1,
                Period = a.col2

            }).ToList();
            return objInterestRateEntity;
        }
    }
    public class FinancialInterestRateNextDayEditRepository : GenericSPRepository<InterestRateEntity, npc_sp_com_getfin_intratenextdayedit_Result>, IFinancialInterestRateNextDayEditRepository
    {
        public FinancialInterestRateNextDayEditRepository() : base(AdminProcNames.FinancialInterestRateNextDayEdit)
        {
        }
        protected override List<InterestRateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_intratenextdayedit_Result> spResult)
        {
            List<InterestRateEntity> objInterestRateEntity = new List<InterestRateEntity>();
            objInterestRateEntity = spResult.Select(a => new InterestRateEntity
            {
                DayId = a.col1,
                Period = a.col2,
                Rate = a.col3
            }).ToList();
            return objInterestRateEntity;
        }
    }
}
