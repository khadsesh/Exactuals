using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class MappingTablesLicensorRepository : GenericSPRepository<MappingTablesLicensorEntity, npc_sp_stg_getmap_ProfitCenterlst_Result>, IMappingTablesLicensorRepository
    {
        public MappingTablesLicensorRepository() : base(DataStagingProcNames.MappingTablesLicensorRepository)
        {
        }

        protected override List<MappingTablesLicensorEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_ProfitCenterlst_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesLicensorEntity
                    {
                        MapIndicator = a.map_in,
                        ProfitCenterCode = a.profit_center_cd,
                        ProfitCenterDescription = a.profit_center_desc,
                        LicensorId = a.licensor_id,
                        LicenseName = a.license_name,
                        LicenseSourceCode = a.license_source_cd,
                    }).ToList();
        }
    }

    public class MappingTablesLicensorDetailRepository : GenericSPRepository<MappingTablesLicensorEntity, npc_sp_stg_getmap_ProfitCentertdetail_Result>, IMappingTablesLicensorDetailRepository
    {
        public MappingTablesLicensorDetailRepository() : base(DataStagingProcNames.MappingTablesLicensorDetailRepository)
        {
        }

        protected override List<MappingTablesLicensorEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_ProfitCentertdetail_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesLicensorEntity
                    {
                        ProfitCenterCode = a.No_column_name1,
                        ProfitCenterDescription = a.No_column_name2,
                        LicensorId = Convert.ToInt32(a.No_column_name3),
                        LicenseName = a.license_name,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        Createdby = a.created_by,
                        CreatedDate = a.No_column_name4,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.No_column_name5,
                    }).ToList();
        }
    }

    public class MappingTablesLicensorAUDRepository : GenericSPRepository<MappingTablesLicensorEntity, npc_sp_stg_updmap_ProfitCenterdetail_Result>, IMappingTablesLicensorAUDRepository
    {
        public MappingTablesLicensorAUDRepository() : base(DataStagingProcNames.MappingTablesLicensorAUDRepository)
        {
        }
    }
}