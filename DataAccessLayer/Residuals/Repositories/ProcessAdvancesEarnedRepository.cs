using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class ProcessAdvancesEarnedListRepository : GenericSPRepository<ProcessAdvancesEarnedGridModel, npc_sp_res_getTV_talent_advance_Result>, IProcessAdvancesEarnedListRepository
    {
        public ProcessAdvancesEarnedListRepository() : base(ResProcNames.ProcessAdvancesEarnedList)
        {
        }
        protected override List<ProcessAdvancesEarnedGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_talent_advance_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessAdvancesEarnedGridModel
                    {
                        FamilyTitle = a.Family,
                        ProductTitle = a.Product,
                        Issue = a.Issue,
                        MPMNumber = a.MPM_Number,
                        Guild = a.Guild,
                        Talent = a.Talent,
                        AdvanceType = a.Advance_Type,
                        PaymentStatus = a.Payment_Status,
                        Amount = a.Amount,
                        Balance = a.Balance,
                        R2MGroup = a.R2M_Group,
                        R2M = a.R2M,
                        VersionId = a.Version,
                        PeriodEndDate = a.Period_End,
                        ReportingDate = a.Reporting_Date,
                        RunNumber = a.Run__,
                        ExhibitionYear = a.Exh_YR,
                        WindowNumber = a.Window__,
                        LevelNumber = a.Level__,
                        AdvnaceSetup = a.Setup,
                        JobCategory = a.Job_Category,
                        PayeeName = a.Payee,
                        PayeeType = a.Payee_Type,
                        MFMDescription = a.MFM,
                        AdvanceDescription = a.Advance_Description
                    }).ToList();
        }
    }
}
