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
    #region Mapping Tables Territory
    public class MappingTablesTerritoryOtherRepository : GenericSPRepository<MappingTablesTerritoryMappingEntity, npc_sp_stg_getmap_othterrlst_Result>, IMappingTablesTerritoryFeederSystemRepository
    {
        public MappingTablesTerritoryOtherRepository() : base(DataStagingProcNames.MappingTablesTerritoryRepository)
        {
        }
        protected override List<MappingTablesTerritoryMappingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_othterrlst_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesTerritoryMappingEntity
                    {
                        ChildId = a.Child,
                        ParentId = a.Parent,
                        Title = a.title,
                        MappedIndicator = a.mapped_ind,
                        R2MCode = a.r2m_cd,
                        MFMCode = a.mfm_cd,
                        TerritoryCode = a.terr_Cd,
                        ShortName = a.short_nm,
                        EffectiveDate = a.eff_dt,
                        LevelNumber = a.level_no,
                        BusinessUnit = a.bus,
                        Territory = a.terr,
                        SubBranch = a.subranch
                    }).ToList();
        }
    }

    public class MappingTablesTerritoryEraRepository : GenericSPRepository<MappingTablesTerritoryMappingEntity, npc_sp_stg_getmap_eraterrlst_Result>, IMappingTablesTerritoryRepository
    {
        public MappingTablesTerritoryEraRepository() : base(DataStagingProcNames.MappingTablesTerritoryListRepository,true)
        {
        }
        protected override List<MappingTablesTerritoryMappingEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_eraterrlst_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesTerritoryMappingEntity
                    {
                        ChildId = a.ID,
                        ParentId = a.ID2,
                        ShortName = a.short_nm,
                        MappedIndicator = a.mapped_ind!=null? Convert.ToInt32(a.mapped_ind): Convert.ToInt32(a.mapped_ind_1),
                        LanguageCode = a.lang_cd,
                        TerritoryTypeCode = a.terr_type_cd,
                        LevelNumber = a.level_no,
                        MFMCode = a.mfm_cd,
                        R2MCode = a.r2m_cd,
                        RootTerritory = a.root_terr,
                    }).ToList();
        }
    }

    public class MappingTablesTerritoryDetailRepository : GenericSPRepository<MappingTablesTerritoryDetailEntity, npc_sp_stg_getmap_terrdetail_Result>, IMappingTablesTerritoryDetailRepository
    {
        public MappingTablesTerritoryDetailRepository() : base(DataStagingProcNames.MappingTablesTerritoryDetailRepository)
        {
        }
        protected override List<MappingTablesTerritoryDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_terrdetail_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesTerritoryDetailEntity
                    {
                        CountryCode = a.cntrycde,
                        CountryTitle = a.ctrytitl,
                        TVGLTerritoryCode = a.tvgl_terr_Cd,
                        TVGLTerritoryName = a.tvgl_terr_nm,
                        SAPTerritoryCode = a.sap_terr_Cd,
                        SAPTerritoryDescription = a.sap_terr_desc,
                        VPTerritoryCode = a.vp_terr_Cd,
                        VPTerritoryName = a.vp_terr_nm,
                        EffectiveDate = a.eff_Dt,
                        TerritoryCode = a.terr_Cd,
                        TerritoryName = a.terr_nm,
                        TerritoryTypeDescription = a.terr_type_desc,
                        LanguageCode = a.lang_nm,
                        XrefEffectiveDate = a.xrefeff_dt,
                        XrefExpireDate = a.xrefexp_dt,
                        Createdby = a.created_by,
                        CreatedDate = a.Created_Dt,
                        RevisedBy = a.Revised_by,
                        RevisedDate = a.Revised_Dt,
                        SubBranch = a.subranch,
                        BranchTitle = a.brantitl,
                        BusinessUnit = a.sap_terr_bu
                    }).ToList();
        }
    }

    public class MappingTablesTerritoryAUDRepository : GenericSPRepository<MappingTablesTerritoryEntity, npc_sp_stg_updmap_terrdetail_Result>, IMappingTablesTerritoryAUDRepository
    {
        public MappingTablesTerritoryAUDRepository() : base(DataStagingProcNames.MappingTablesTerritoryAUDRepository)
        {
        }
    }
    #endregion

    #region Mapping Tables Territory Maintenance
    public class MappingTablesTerritoryMaintenanceRepository : GenericSPRepository<MappingTablesTerritoryMaintenanceEntity, npc_sp_stg_getmap_terr_maintenancelst_Result>, IMappingTablesTerritoryMaintenanceRepository
    {
        public MappingTablesTerritoryMaintenanceRepository() : base(DataStagingProcNames.MappingTablesTerritoryMaintenanceRepository)
        {
        }
        protected override List<MappingTablesTerritoryMaintenanceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_terr_maintenancelst_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesTerritoryMaintenanceEntity
                    {
                        RCTerritory = a.RC_territory,
                        TVTerritory = a.TV_territory,
                        SAPTerritory = a.sap_territory,
                        VPTerritory = a.vp_terittiry,
                        BusinessUnit = a.bus,
                        SubBranch = a.subranch,
                        Name = a.Name,
                        Region = a.sap_territory != null ? a.sap_region : a.region,
                        Country = a.sap_territory != null ? a.sap_country : a.country,
                        State = a.sap_territory != null ? a.sap_state : a.state,
                        Language = a.sap_territory != null ? a.sap_language : a.language,
                        EffectiveDate = a.eff_dt,
                        TerritoryCode = a.No_column_name1
                    }).ToList();
        }
    }

    public class MappingTablesTerritoryMaintenanceDetailRepository : GenericSPRepository<MappingTablesTerritoryMaintenanceEntity, npc_sp_stg_getmap_terr_maintenancedtl_Result>, IMappingTablesTerritoryMaintenanceDetailRepository
    {
        public MappingTablesTerritoryMaintenanceDetailRepository() : base(DataStagingProcNames.MappingTablesTerritoryMaintenanceDetailRepository)
        {
        }
        protected override List<MappingTablesTerritoryMaintenanceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_terr_maintenancedtl_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesTerritoryMaintenanceEntity
                    {
                        RCTerritory = a.RC_territory,
                        TVTerritory = a.TV_territory,
                        SAPTerritory = a.sap_territory,
                        VPTerritory = a.vp_terittiry,
                        SubBranch = a.subranch,
                        Name = a.name1,
                        BranchTitle = a.brantitl,
                        EffectiveDate = a.eff_dt,
                        Region = a.sap_territory != null ? a.sap_region : a.region,
                        Country = a.sap_territory != null ? a.sap_country : a.country,
                        State = a.sap_territory != null ? a.sap_state : a.state,
                        Language = a.sap_territory != null ? a.sap_language : a.language,
                        BusinessUnit = a.bus_unit,
                        Createdby = a.created_by,
                        CreatedDate = a.RC_territory == null ? a.No_column_name2: a.No_column_name1,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.RC_territory == null ? a.No_column_name3 : a.No_column_name2,
                    }).ToList();
        }
    }

    public class MappingTablesTerritoryMaintenanceAUDRepository : GenericSPRepository<MappingTablesTerritoryMaintenanceEntity, npc_sp_stg_updmap_terr_maintenancedtl_Result>, IMappingTablesTerritoryMaintenanceAUDRepository
    {
        public MappingTablesTerritoryMaintenanceAUDRepository() : base(DataStagingProcNames.MappingTablesTerritoryMaintenanceAUDRepository)
        {
        }
    }
    #endregion
}