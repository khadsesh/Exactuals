using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IPictureAnalysisProductReportRepository : IGenericSPRepository<PictureAnalysisProductReportEntity, npc_sp_par_getpa_sch1lst_Result> { }
    public interface IPictureAnalysisProductReportAddRepository : IGenericSPRepository<PictureAnalysisProductReportEntity, npc_sp_par_updpa_schreports_Result> { }
    public interface ISelectionNumberSearchRepository : IGenericSPRepository<SelectionNumberSearchEntity, npc_sp_com_getfly_sellst_Result> { }
}
