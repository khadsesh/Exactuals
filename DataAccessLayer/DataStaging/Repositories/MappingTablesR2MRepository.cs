using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    #region MappingTables R2M
    public class MappingTablesR2MRepository : GenericSPRepository<MappingTablesR2MEntity, npc_sp_stg_getmap_r2mlst_Result>, IMappingTablesR2MRepository
    {
        public MappingTablesR2MRepository() : base(DataStagingProcNames.MappingTablesR2MRepository)
        {
        }

        protected override List<MappingTablesR2MEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_r2mlst_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesR2MEntity
                    {
                        R2MCode = a.r2m_cd,
                        R2MDescription = a.r2m_desc,
                        Map = a.map,
                        FeederEffectiveDate = a.fdr_eff_dt,
                        XrefR2mCode = a.xref_r2m_cd,
                        XrefEffectiveDate = a.xref_eff_dt,
                        XrefExpiryDate = a.xref_exp_dt,
                        ParisR2MCode = a.paris_r2m,
                        ParisR2MDescription = a.paris_r2m_desc,
                        FeederR2MCode = a.fdr_r2m_cd,
                        FeederR2MDescription = a.fdr_r2m_desc
                    }).ToList();
        }
    }
    public class MappingTablesR2MDetailRepository : GenericSPRepository<MappingTablesR2MEntity, npc_sp_stg_getmap_r2mdetail_Result>, IMappingTablesR2MDetailRepository
    {
        public MappingTablesR2MDetailRepository() : base(DataStagingProcNames.MappingTablesR2MDetailRepository)
        {
        }

        protected override List<MappingTablesR2MEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_r2mdetail_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesR2MEntity
                    {
                        Indicator = a.Radio_Button,
                        R2MCode = a.r2m_cd,
                        R2MDescription = a.r2m_desc,
                        FeederEffectiveDate = a.fdr_eff_dt,
                        ParisR2MCode = a.paris_r2m_cd,
                        ParisR2MDescription = a.paris_r2m_desc,
                        XrefEffectiveDate = a.map_r2m_xref_eff_dt,
                        XrefExpiryDate = a.map_r2m_xref_exp_dt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        ServerDate = a.server_date,
                        Map = a.map,
                        MarketCode = a.mrkt_cd,
                        FeederR2MCode = a.fdr_r2m_cd,
                        FeederR2MDescription = a.fdr_r2m_cd,
                        R2MXrefEffectivedate = a.r2m_xref_eff_dt,
                    }).ToList();
        }
    }

    public class MappingTablesR2MAUDRepository : GenericSPRepository<MappingTablesR2MEntity, npc_sp_stg_updmap_r2mdetail_Result>, IMappingTablesR2MAUDRepository
    {
        public MappingTablesR2MAUDRepository() : base(DataStagingProcNames.MappingTablesR2MAUDRepository)
        {
        }
    }
    #endregion

    #region MappingTables R2M Maint
    public class MappingTablesR2MMaintRepository : GenericSPRepository<MappingTablesR2MMaintEntity, npc_sp_stg_getmap_r2m_maintenancelst_Result>, IMappingTablesR2MMaintRepository
    {
        public MappingTablesR2MMaintRepository() : base(DataStagingProcNames.MappingTablesR2MMaintRepository)
        {
        }

        protected override List<MappingTablesR2MMaintEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_r2m_maintenancelst_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesR2MMaintEntity
                    {
                        R2MCode = a.r2m_code,
                        R2MDescription = a.r2m_desc,
                        MarketCode = a.mrkt_cd,
                        PrimMktDescription = a.prim_mkt_dsc,
                        Source = a.No_column_name1,
                    }).ToList();
        }
    }

    public class MappingTablesR2MMaintDetailRepository : GenericSPRepository<MappingTablesR2MMaintEntity, npc_sp_stg_getmap_r2m_maintenancedtl_Result>, IMappingTablesR2MMaintDetailRepository
    {
        public MappingTablesR2MMaintDetailRepository() : base(DataStagingProcNames.MappingTablesR2MMaintDetailRepository)
        {
        }

        protected override List<MappingTablesR2MMaintEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getmap_r2m_maintenancedtl_Result> spResult)
        {
            return (from a in spResult
                    select new MappingTablesR2MMaintEntity
                    {
                        SapMarketCode = a.sap_mrkt_cd,
                        SapMarketDescription = a.sap_mrkt_desc,
                        EffectiveDate = a.No_column_name1,
                        Createdby = a.created_by,
                        NoColumnName2 = a.No_column_name2,
                        RevisedBy = a.revised_by,
                        NoColumnName3 = a.No_column_name3,
                        MarketCode = a.mrkt_cd,
                        PrimMktDescription = a.prim_mkt_dsc,
                        HVIndicator = a.HV_ind,
                    }).ToList();
        }
    }

    public class MappingTablesR2MMaintAUDRepository : GenericSPRepository<MappingTablesR2MMaintEntity, npc_sp_stg_updmap_r2m_maintenancedtl_Result>, IMappingTablesR2MMaintAUDRepository
    {
        public MappingTablesR2MMaintAUDRepository() : base(DataStagingProcNames.MappingTablesR2MMaintAUDRepository)
        {
        }
    }
    #endregion
}