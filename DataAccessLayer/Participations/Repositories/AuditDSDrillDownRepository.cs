using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class AuditDSDrillDownHistoricalDateRepository : GenericSPRepository<AuditDSDrillDownEntity, npc_get_min_historical_date_Result>, IAuditDSDrillDownHistoricalDateRepository
    {
        public AuditDSDrillDownHistoricalDateRepository() : base(ParProcNames.AuditDSDrillDownHistoricalDate)
        {
        }
        protected override List<AuditDSDrillDownEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_get_min_historical_date_Result> spResult)
        {
            return (from a in spResult
                    select new AuditDSDrillDownEntity
                    {
                        BeginDayId = a.day_id
                    }).ToList();
        }
    }

    public class AuditDSDrillDownSubmitRepository : GenericSPRepository<AuditDSDrillDownEntity, npc_submit_drill_down_request_Result>, IAuditDSDrillDownSubmitRepository
    {
        public AuditDSDrillDownSubmitRepository() : base(ParProcNames.AuditDSDrillDownSubmit)
        {
        }
    }

    public class AuditDSDrillDownListRepository : GenericSPRepository<AuditDSDrillDownEntity, npc_get_data_staging_drill_down_list_Result>, IAuditDSDrillDownListRepository
    {
        public AuditDSDrillDownListRepository() : base(ParProcNames.AuditDSDrillDownList)
        {
        }
        protected override List<AuditDSDrillDownEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_get_data_staging_drill_down_list_Result> spResult)
        {
            return (from a in spResult
                    orderby a.request_id descending
                    select new AuditDSDrillDownEntity
                    {
                        RequestId = a.request_id,
                        CompletedIndicator = a.completed_ind == "1" ? "Yes" : "No",
                        UserName = a.username,
                        SubmitDate = a.submit_date,
                        Obligation = a.obligation_id,
                        Statement = a.stmt_desc,
                        FileName = a.the_file_name,
                        CharmSharepointURL  = a.charm_sharepoint_url
                    }).ToList();
        }
    }

    public class AuditDSDrillDownObligatedStmtDateRepository : GenericSPRepository<AuditDSDrillDownEntity, npc_get_last_obligated_statement_date_Result>, IAuditDSDrillDownObligatedStmtDateRepository
    {
        public AuditDSDrillDownObligatedStmtDateRepository() : base(ParProcNames.AuditDSDrillDownObligatedStmtDate)
        {
        }
        protected override List<AuditDSDrillDownEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_get_last_obligated_statement_date_Result> spResult)
        {
            return (from a in spResult
                    select new AuditDSDrillDownEntity
                    {
                        LastObligatedDayId = a.last_obligated_day_id
                    }).ToList();
        }
    }

    public class AuditDSDrillDownMPMValidationRepository : GenericSPRepository<AuditDSDrillDownEntity, npc_validate_mpm_number_Result>, IAuditDSDrillDownMPMValidationRepository
    {
        public AuditDSDrillDownMPMValidationRepository() : base(ParProcNames.AuditDSDrillDownValidateMPMNumber)
        {
        }
        protected override List<AuditDSDrillDownEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_validate_mpm_number_Result> spResult)
        {
            return (from a in spResult
                    select new AuditDSDrillDownEntity
                    {
                        ValidMPMNumber = a.m_count == 0 ? false : true
                    }).ToList();
        }
    }
}