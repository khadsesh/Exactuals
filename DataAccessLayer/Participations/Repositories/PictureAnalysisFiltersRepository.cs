using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    #region Picture Analysis Filters
    public class PictureAnalysisFiltersRepository : GenericSPRepository<PictureAnalysisFiltersEntity, npc_sp_par_getpa_filterlist_Result>, IPictureAnalysisFiltersRepository
    {
        public PictureAnalysisFiltersRepository() : base(ParProcNames.PictureAnalysisFiltersList)
        {
        }

        protected override List<PictureAnalysisFiltersEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getpa_filterlist_Result> spResult)
        {
            return (from a in spResult
                    select new PictureAnalysisFiltersEntity
                    {
                        FilterId = a.filter_id,
                        FilterDescription = a.filter_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class PictureAnalysisFiltersDetailRepository : GenericSPRepository<PictureAnalysisFiltersEntity, npc_sp_par_getpa_filterdetail_Result>, IPictureAnalysisFiltersDetailRepository
    {
        public PictureAnalysisFiltersDetailRepository() : base(ParProcNames.PictureAnalysisFiltersDetail)
        {
        }

        protected override List<PictureAnalysisFiltersEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getpa_filterdetail_Result> spResult)
        {
            return (from a in spResult
                    select new PictureAnalysisFiltersEntity
                    {
                        FilterDescription = a.filter_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class PictureAnalysisFiltersAUDRepository : GenericSPRepository<PictureAnalysisFiltersEntity, npc_sp_par_updpa_filterdetail_Result>, IPictureAnalysisFiltersAUDRepository
    {
        public PictureAnalysisFiltersAUDRepository() : base(ParProcNames.PictureAnalysisFiltersAUD)
        {
        }
    }
    #endregion

    #region Picture Analysis Filters Include Exclude
    public class PictureAnalysisFiltersIncludeExcludeRepository : GenericSPRepository<PictureAnalysisFiltersIncludeExcludeEntity, npc_sp_par_getpa_filter_incexclist_Result>, IPictureAnalysisFiltersIncludeExcludeRepository
    {
        public PictureAnalysisFiltersIncludeExcludeRepository() : base(ParProcNames.PictureAnalysisFiltersIncludeExcludeList)
        {
        }

        protected override List<PictureAnalysisFiltersIncludeExcludeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getpa_filter_incexclist_Result> spResult)
        {
            return (from a in spResult
                    select new PictureAnalysisFiltersIncludeExcludeEntity
                    {
                        FilterExcludeId = a.filter_exclude_id,
                        IncludeIndicator = a.include_ind,
                        IncludeType = a.include_type,
                        Detail = a.detail,
                        ExcludeDescription = a.exclude_desc
                    }).ToList();
        }
    }

    public class PictureAnalysisFiltersIncludeExcludeDetailRepository : GenericSPRepository<PictureAnalysisFiltersIncludeExcludeEntity, npc_sp_par_getpa_filter_incexcdetail_Result>, IPictureAnalysisFiltersIncludeExcludeDetailRepository
    {
        public PictureAnalysisFiltersIncludeExcludeDetailRepository() : base(ParProcNames.PictureAnalysisFiltersIncludeExcludeDetail)
        {
        }

        protected override List<PictureAnalysisFiltersIncludeExcludeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getpa_filter_incexcdetail_Result> spResult)
        {
            return (from a in spResult
                    select new PictureAnalysisFiltersIncludeExcludeEntity
                    {
                        IncludeIndicator = a.include_ind,
                        ExcludeDescription = a.exclude_desc,
                        R2mGroupCode = a.r2m_group_cd,
                        TerritoryCode = a.terr_cd,
                        ShortName = a.short_nm,
                        SourceCode = a.source_cd,
                        VideoIndicator = a.video_ind,
                        LabelCode = a.label_cd,
                        DataOriginSourceCode = a.data_origin_source_cd,
                        DataOriginDescription = a.data_origin_desc,
                        DataOriginCode = a.data_origin_cd,
                        CollectionTypeCode = a.coll_type_cd,
                        RevenueTypeCode = a.rev_type_cd,
                        DistChannelId = a.dist_channel_id,
                        SalesCategoryCode = a.sales_category_cd
                    }).ToList();
        }
    }

    public class PictureAnalysisFiltersIncludeExcludeAUDRepository : GenericSPRepository<PictureAnalysisFiltersIncludeExcludeEntity, npc_sp_par_updpa_filter_incexcdetail_Result>, IPictureAnalysisFiltersIncludeExcludeAUDRepository
    {
        public PictureAnalysisFiltersIncludeExcludeAUDRepository() : base(ParProcNames.PictureAnalysisFiltersIncludeExcludeAUD)
        {
        }
    }
    #endregion
}