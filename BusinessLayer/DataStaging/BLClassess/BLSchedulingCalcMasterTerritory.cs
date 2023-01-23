using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSchedulingCalcMasterTerritory : IBLSchedulingCalcMasterTerritory
    {
        private readonly ISchedulingCalcMasterTerritoryRepository _SchedulingCalcMasterTerritoryRepo;
        private readonly ISchedulingCalcMasterTerritorySavedRepository _SchedulingCalcMasterTerritorySavedRepo;
        private readonly ISchedulingCalcMasterTerritoryAUDRepository _SchedulingCalcMasterTerritoryAUDRepo;

        public BLSchedulingCalcMasterTerritory(
            ISchedulingCalcMasterTerritoryRepository SchedulingCalcMasterTerritoryRepo,
            ISchedulingCalcMasterTerritorySavedRepository SchedulingCalcMasterTerritorySavedRepo,
            ISchedulingCalcMasterTerritoryAUDRepository SchedulingCalcMasterTerritoryAUDRepo
            )
        {
            _SchedulingCalcMasterTerritoryRepo = SchedulingCalcMasterTerritoryRepo;
            _SchedulingCalcMasterTerritorySavedRepo = SchedulingCalcMasterTerritorySavedRepo;
            _SchedulingCalcMasterTerritoryAUDRepo = SchedulingCalcMasterTerritoryAUDRepo;
        }

        public List<SchedulingCalcMasterTerritoryDetailEntity> GetTerritoryList(SchedulingCalcMasterTerritoryDetailEntity SearchContext, ExceptionMessage message)
        {
            return _SchedulingCalcMasterTerritoryRepo.GetSPData(new
            {
                @Pterr_template_id = SearchContext.TerritoryTemplateId,
                @root_terr_cd = SearchContext.Source
            }, message).EntityList;
        }

        public List<SchedulingCalcMasterSavedTerritoryEntity> GetSavedTerritoryList(SchedulingCalcMasterSavedTerritoryEntity schedulingCalcMasterTerritoryEntity, ExceptionMessage message)
        {
            return _SchedulingCalcMasterTerritorySavedRepo.GetSPData(new
            {
                @Source = schedulingCalcMasterTerritoryEntity.Source,
                @TempID = schedulingCalcMasterTerritoryEntity.TerritoryTemplateId
            }, message).EntityList;
        }

        public SchedulingCalcMasterTerritoryEntity Update(SchedulingCalcMasterTerritoryEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @myString = entity.SelectedTerritoryIds.Replace(" ", "-"),
                @deliminator = entity.Deliminator,
                @Source = entity.Source,
                @TempID = entity.TerritoryTemplateId,
                @SelALL = entity.SelectAll ? 1 : 0
            };
            MainViewModel<SchedulingCalcMasterTerritoryEntity> ModelData = _SchedulingCalcMasterTerritoryAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }
    }
}