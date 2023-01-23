using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    #region  MappingTablesTerritory
    [Route("api/[controller]")]
    public class MappingTablesTerritoryController : PageController<MappingTablesTerritoryEntity>
    {
        private readonly IBLMappingTablesTerritory _BLLogicClass;

        public MappingTablesTerritoryController(IBLMappingTablesTerritory blMappingTablesTerritory)
        {
            _BLLogicClass = blMappingTablesTerritory;
        }

        protected override List<MappingTablesTerritoryEntity> GridSearch(MappingTablesTerritoryEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override MappingTablesTerritoryEntity GetRecordDetail(MappingTablesTerritoryEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        [HttpPost("[action]")]
        public MainViewModel<MappingTablesTerritoryEntity> GetMappingTablesRecordDetail([FromBody]MappingTablesTerritoryEntity entity)
        {
            MappingTablesTerritoryEntity results = null;            
            ExceptionMessage message = new ExceptionMessage(MethodBase.GetCurrentMethod().Name);
            try
            {
                if (SessionNotValid())
                    SessionExpired(message);
                else
                {
                    SetUserIdentity(message);
                    results = _BLLogicClass.GetRecordDetail(entity, message);

                    if (message.Status)
                    {
                        if (message.UserMessages.Count == 0)
                            message.LastUserMessage = "Record Fetched";
                    }

                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return new MainViewModel<MappingTablesTerritoryEntity>(results, message);
        }

        protected override void InternalUpdateNewDetails(MappingTablesTerritoryEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override MappingTablesTerritoryEntity InternalUpdateExistingDetails(MappingTablesTerritoryEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region  MappingTablesTerritoryMaintenance
    public class MappingTablesTerritoryMaintenanceController : PageController<MappingTablesTerritoryMaintenanceEntity>
    {
        private readonly IBLMappingTablesTerritoryMaintenance _BLLogicClass;

        public MappingTablesTerritoryMaintenanceController(IBLMappingTablesTerritoryMaintenance blMappingTablesTerritoryMaintenance)
        {
            _BLLogicClass = blMappingTablesTerritoryMaintenance;
        }

        protected override List<MappingTablesTerritoryMaintenanceEntity> GridSearch(MappingTablesTerritoryMaintenanceEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override MappingTablesTerritoryMaintenanceEntity GetRecordDetail(MappingTablesTerritoryMaintenanceEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(MappingTablesTerritoryMaintenanceEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override MappingTablesTerritoryMaintenanceEntity InternalUpdateExistingDetails(MappingTablesTerritoryMaintenanceEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(MappingTablesTerritoryMaintenanceEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion
}