using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class SchedulingCalcMasterTerritoryRepository : GenericSPRepository<SchedulingCalcMasterTerritoryDetailEntity, npc_sp_par_get_territoryListAll_Result>, ISchedulingCalcMasterTerritoryRepository
    {
        public SchedulingCalcMasterTerritoryRepository() : base(DataStagingProcNames.SchedulingCalcMasterTerritoryRepository)
        {
        }

        protected override List<SchedulingCalcMasterTerritoryDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_territoryListAll_Result> spResult)
        {
            List<SchedulingCalcMasterTerritoryDetailEntity> objSchedulingCalcMasterTerritoryEntity = new List<SchedulingCalcMasterTerritoryDetailEntity>();
            objSchedulingCalcMasterTerritoryEntity = (from a in spResult
                                                           select new SchedulingCalcMasterTerritoryDetailEntity
                                                           {
                                                               ShortName = a.short_nm,
                                                               TerritoryId = a.ID,
                                                               LevelNo = a.level_no,
                                                               TerritoryParentId = a.ID2,
                                                               LanguageCode = a.lang_cd,
                                                               TerritoryTypeCode = a.terr_type_cd,
                                                               TerritoryName = a.terr_nm,
                                                               RootTerritory =a.root_terr,
                                                               TerritoryTemplateId = a.terr_Template_id,                                                               
                                                               }).ToList();
            return objSchedulingCalcMasterTerritoryEntity;
        }
    }
    
    public class SchedulingCalcMasterTerritorySavedListRepository : GenericSPRepository<SchedulingCalcMasterSavedTerritoryEntity, npc_sp_stg_GetSavedTerritory_Result>, ISchedulingCalcMasterTerritorySavedRepository
    {
        public SchedulingCalcMasterTerritorySavedListRepository() : base(DataStagingProcNames.SchedulingCalcMasterTerritorySavedList)
        {
        }

        protected override List<SchedulingCalcMasterSavedTerritoryEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_GetSavedTerritory_Result> spResult)
        {
            List<SchedulingCalcMasterSavedTerritoryEntity> objSchedulingCalcMasterSavedTerritoryEntity = new List<SchedulingCalcMasterSavedTerritoryEntity>();
            objSchedulingCalcMasterSavedTerritoryEntity = (from a in spResult
                                                  select new SchedulingCalcMasterSavedTerritoryEntity
                                                  {
                                                    ShortName = a.short_nm,
                                                    TerritoryId = a.ID,
                                                    LevelNo = a.level_no
                                                  }).ToList();
            return objSchedulingCalcMasterSavedTerritoryEntity;
        }
    }
    
    public class SchedulingCalcMasterTerritoryAUDRepository : GenericSPRepository<SchedulingCalcMasterTerritoryEntity, npc_sp_stg_SaveTerritory_Result>, ISchedulingCalcMasterTerritoryAUDRepository
    {
        public SchedulingCalcMasterTerritoryAUDRepository() : base(DataStagingProcNames.SchedulingCalcMasterTerritoryAUDRepository)
        {
        }    
    }
}