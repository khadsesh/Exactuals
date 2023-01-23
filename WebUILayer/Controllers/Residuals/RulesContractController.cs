using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    #region Rules Contract Due Dates
    public class RulesContractDueDatesController : PageController<RulesContractDueDatesEntity>
    {
        private readonly IBLRulesContractDueDates _BLLogicClass;

        public RulesContractDueDatesController(IBLRulesContractDueDates blRulesContractDueDates)
        {
            _BLLogicClass = blRulesContractDueDates;
        }

        protected override List<RulesContractDueDatesEntity> GridSearch(RulesContractDueDatesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesContractDueDatesEntity GetRecordDetail(RulesContractDueDatesEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(RulesContractDueDatesEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesContractDueDatesEntity InternalUpdateExistingDetails(RulesContractDueDatesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesContractDueDatesEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Rules Contract Pension Groups
    public class RulesContractPensionGroupsController : GridController<RulesContractPensionGroupsEntity, RulesContractPensionGroupsGridModel>
    {
        private readonly IBLRulesContractPensionGroups _BLLogicClass;

        public RulesContractPensionGroupsController(IBLRulesContractPensionGroups blRulesContractPensionGroups)
        {
            _BLLogicClass = blRulesContractPensionGroups;
        }

        protected override List<RulesContractPensionGroupsGridModel> GridSearch(RulesContractPensionGroupsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override RulesContractPensionGroupsEntity GetRecordDetail(RulesContractPensionGroupsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(RulesContractPensionGroupsEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesContractPensionGroupsEntity InternalUpdateExistingDetails(RulesContractPensionGroupsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesContractPensionGroupsEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Rules Contract Allocation
    public class RulesContractAllocationController : PageController<RulesContractAllocationEntity>
    {
        private readonly IBLRulesContractAllocation _BLLogicClass;

        public RulesContractAllocationController(IBLRulesContractAllocation blRulesContractAllocation)
        {
            _BLLogicClass = blRulesContractAllocation;
        }

        protected override List<RulesContractAllocationEntity> GridSearch(RulesContractAllocationEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesContractAllocationEntity GetRecordDetail(RulesContractAllocationEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(RulesContractAllocationEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesContractAllocationEntity InternalUpdateExistingDetails(RulesContractAllocationEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesContractAllocationEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Rules Contract Hierarchy
    public class RulesContractHierarchyController : PageController<RulesContractHierarchyEntity>
    {
        private readonly IBLRulesContractHierarchy _BLLogicClass;

        public RulesContractHierarchyController(IBLRulesContractHierarchy blRulesContractHierarchy)
        {
            _BLLogicClass = blRulesContractHierarchy;
        }

        protected override List<RulesContractHierarchyEntity> GridSearch(RulesContractHierarchyEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RulesContractHierarchyEntity GetRecordDetail(RulesContractHierarchyEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(RulesContractHierarchyEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesContractHierarchyEntity InternalUpdateExistingDetails(RulesContractHierarchyEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesContractHierarchyEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion
}