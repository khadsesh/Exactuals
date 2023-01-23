using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IAuditDSDrillDownHistoricalDateRepository : IGenericSPRepository<AuditDSDrillDownEntity, npc_get_min_historical_date_Result> { }
    public interface IAuditDSDrillDownSubmitRepository : IGenericSPRepository<AuditDSDrillDownEntity, npc_submit_drill_down_request_Result> { }
    public interface IAuditDSDrillDownListRepository : IGenericSPRepository<AuditDSDrillDownEntity, npc_get_data_staging_drill_down_list_Result> { }
    public interface IAuditDSDrillDownObligatedStmtDateRepository : IGenericSPRepository<AuditDSDrillDownEntity, npc_get_last_obligated_statement_date_Result> { }
    public interface IAuditDSDrillDownMPMValidationRepository : IGenericSPRepository<AuditDSDrillDownEntity, npc_validate_mpm_number_Result> { }
}