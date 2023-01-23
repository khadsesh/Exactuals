using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class SchedulingCalcMasterTerritoryController : PageController<SchedulingCalcMasterTerritoryEntity>
    {
        private readonly IBLSchedulingCalcMasterTerritory _BLLogicClass;

        public SchedulingCalcMasterTerritoryController(IBLSchedulingCalcMasterTerritory blSchedulingCalcMasterTerritory)
        {
            _BLLogicClass = blSchedulingCalcMasterTerritory;
        }

        protected override SchedulingCalcMasterTerritoryEntity GetRecordDetail(SchedulingCalcMasterTerritoryEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SchedulingCalcMasterTerritoryEntity> GridSearch(SchedulingCalcMasterTerritoryEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            List<SchedulingCalcMasterTerritoryEntity> objData = new List<SchedulingCalcMasterTerritoryEntity>();
            objData.Add(new SchedulingCalcMasterTerritoryEntity());
            objData[0].territoryList = _BLLogicClass.GetTerritoryList(new SchedulingCalcMasterTerritoryDetailEntity { Source = searchModel.Source ,TerritoryTemplateId = searchModel.TerritoryTemplateId }, message);
            objData[0].savedTerritoryList = _BLLogicClass.GetSavedTerritoryList(new SchedulingCalcMasterSavedTerritoryEntity{ Source = searchModel.Source, TerritoryTemplateId = searchModel.TerritoryTemplateId }, message);
            if (objData[0].territoryList != null)
                objData[0].territoryList.FindAll(o => (o.TerritoryParentId.ToLower() == o.TerritoryId.ToLower())).ForEach(o => o.TerritoryParentId = null);            
            return objData;
        }       

        protected override SchedulingCalcMasterTerritoryEntity InternalUpdateExistingDetails(SchedulingCalcMasterTerritoryEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
}