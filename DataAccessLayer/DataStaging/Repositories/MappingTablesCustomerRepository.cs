using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class MappingTablesCustomerRepository : GenericSPRepository<MappingTablesCustomerEntity, npc_sp_stg_getmap_custlst_Result>, IMappingTablesCustomerRepository
    {
        public MappingTablesCustomerRepository() : base(DataStagingProcNames.MappingTablesCustomerRepository) { }

        protected override List<MappingTablesCustomerEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_custlst_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesCustomerEntity
                    {
                        MapIndicator = a.map_ind,
                        DataOriginDescription = a.data_origin_desc,
                        DataOriginCode = a.data_origin_cd,
                        OriginType = a.origin_type,
                        DataOriginSourceCode = a.data_origin_source_cd,
                        CustomerName = a.cust_name,
                        CustomerNumber = a.cust_nbr,
                    }).ToList();
        }
    }

    public class MappingTablesCustomerDetailRepository : GenericSPRepository<MappingTablesCustomerEntity, npc_sp_stg_getmap_custdetail_Result>, IMappingTablesCustomerDetailRepository
    {
        public MappingTablesCustomerDetailRepository() : base(DataStagingProcNames.MappingTablesCustomerDetailRepository) { }

        protected override List<MappingTablesCustomerEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_custdetail_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesCustomerEntity
                    {
                        MapIndicator = a.map_ind,
                        DataOriginDescription = a.data_origin_desc,
                        DataOriginCode = a.data_origin_cd,
                        OriginType = a.origin_type,
                        DataOriginSourceCode = a.data_origin_source_cd,
                        CustomerName = a.cust_name,
                        CustomerNumber = a.cust_nbr,
                        XrefEffectiveDate = a.eff_dt,
                        XrefExpireDate = a.exp_dt
                    }).ToList();
        }
    }

    public class MappingTablesCustomerAUDRepository : GenericSPRepository<MappingTablesCustomerEntity, npc_sp_stg_updmap_custdetail_Result>, IMappingTablesCustomerAUDRepository
    {
        public MappingTablesCustomerAUDRepository() : base(DataStagingProcNames.MappingTablesCustomerAUDRepository)
        {
        }
    }
}