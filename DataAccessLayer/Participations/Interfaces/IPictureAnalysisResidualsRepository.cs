using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IPictureAnalysisResidualsRepository : IGenericSPRepository<PictureAnalysisResidualsEntity, npc_sp_par_get_Res_Analysis_rpt_Result> { }
}