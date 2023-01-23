using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class ProcessHVAllocationRepository : GenericSPRepository<ProcessHVAllocationEntity, npc_sp_res_getTV_ManAllocLst_Result>, IProcessHVAllocationRepository
    {
        public ProcessHVAllocationRepository() : base(ResProcNames.ProcessHVAllocationList) { }

        protected override List<ProcessHVAllocationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_ManAllocLst_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessHVAllocationEntity
                    {
                        SourceProductId = a.source_product_id,
                        ProductTitle = a.product_title,
                        Level = a.lvl,
                        SourceSelectionId = a.source_selection_id == null ? "Null" : a.source_selection_id,
                    }).ToList();
        }
    }

    public class ProcessHVAllocationDetailRepository : GenericSPRepository<ProcessHVAllocationDetailEntity, npc_sp_res_getTV_ManAllocDetl_Result>, IProcessHVAllocationDetailRepository
    {
        public ProcessHVAllocationDetailRepository() : base(ResProcNames.ProcessHVAllocationDetailList, true) { }

        protected override List<ProcessHVAllocationDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_ManAllocDetl_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessHVAllocationDetailEntity
                    {
                        SourceProductId = a.source_product_id,
                        ProductTitle = a.product_title_1,
                        SourceSelectionId = a.source_selection_id,
                        EpisodeProductId = a.episode_product_id,
                        EpisodeTitle = a.product_title_2,
                        AllocationPercent = a.No_Column_Name1
                    }).ToList();
        }
    }

    public class ProcessHVAllocationAUDRepository : GenericSPRepository<ProcessHVAllocationEntity, npc_sp_res_updTV_ManAllocDetl_Result>, IProcessHVAllocationAUDRepository
    {
        public ProcessHVAllocationAUDRepository() : base(ResProcNames.ProcessHVAllocationAUD)
        {
        }
    }
}
