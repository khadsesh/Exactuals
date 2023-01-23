using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IPictureAnalysisFiltersRepository : IGenericSPRepository<PictureAnalysisFiltersEntity, npc_sp_par_getpa_filterlist_Result> { }
    public interface IPictureAnalysisFiltersDetailRepository : IGenericSPRepository<PictureAnalysisFiltersEntity, npc_sp_par_getpa_filterdetail_Result> { }
    public interface IPictureAnalysisFiltersAUDRepository : IGenericSPRepository<PictureAnalysisFiltersEntity, npc_sp_par_updpa_filterdetail_Result> { }

    public interface IPictureAnalysisFiltersIncludeExcludeRepository : IGenericSPRepository<PictureAnalysisFiltersIncludeExcludeEntity, npc_sp_par_getpa_filter_incexclist_Result> { }
    public interface IPictureAnalysisFiltersIncludeExcludeDetailRepository : IGenericSPRepository<PictureAnalysisFiltersIncludeExcludeEntity, npc_sp_par_getpa_filter_incexcdetail_Result> { }
    public interface IPictureAnalysisFiltersIncludeExcludeAUDRepository : IGenericSPRepository<PictureAnalysisFiltersIncludeExcludeEntity, npc_sp_par_updpa_filter_incexcdetail_Result> { }
}
