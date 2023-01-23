using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class MappingTablesHVMarketRepository : GenericSPRepository<MappingTablesHVMarketEntity, npc_sp_stg_getmap_HvMarketMaplst_Result>, IMappingTablesHVMarketRepository
    {
        public MappingTablesHVMarketRepository() : base(DataStagingProcNames.MappingTablesHVMarketRepository)
        {
        }

        protected override List<MappingTablesHVMarketEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_HvMarketMaplst_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesHVMarketEntity
                    {
                        SapMarketCode = a.sap_mrkt_cd,
                        SapMarketDescription = a.sap_mrkt_desc,
                        CollectionType = a.coll_desc,
                        RevenueType = a.rev_desc,
                        DistributionChannelType = a.dist_channel_desc,
                    }).ToList();
        }
    }

    public class MappingTablesHVMarketDetailRepository : GenericSPRepository<MappingTablesHVMarketEntity, npc_sp_stg_getmap_HvMarketMapdtl_Result>, IMappingTablesHVMarketDetailRepository
    {
        public MappingTablesHVMarketDetailRepository() : base(DataStagingProcNames.MappingTablesHVMarketDetailRepository)
        {
        }

        protected override List<MappingTablesHVMarketEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_HvMarketMapdtl_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesHVMarketEntity
                    {
                        SapMarketCode = a.sap_mrkt_cd,
                        SapMarketDescription = a.sap_mrkt_desc,
                        CollectionType = a.coll_type,
                        RevenueType = a.rev_type,
                        DistributionChannelId = a.dist_channel_id,
                        Createdby = a.created_by,
                        CreatedDate = a.No_column_name1,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.No_column_name2,
                    }).ToList();
        }
    }

    public class MappingTablesHVMarketAUDRepository : GenericSPRepository<MappingTablesHVMarketEntity, npc_sp_stg_updmap_HvMarketMapdetail_Result>, IMappingTablesHVMarketAUDRepository
    {
        public MappingTablesHVMarketAUDRepository() : base(DataStagingProcNames.MappingTablesHVMarketAUDRepository)
        {
        }
    }
}