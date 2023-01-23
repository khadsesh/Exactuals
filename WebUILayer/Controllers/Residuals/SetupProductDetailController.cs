using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    #region Product Detail
    public class SetupProductDetailController : GridController<ProductDetailEntity, SetupProductDeleteTalentEntity>
    {
        private readonly IBLProductDetail _BLLogicClass;

        public SetupProductDetailController(IBLProductDetail bLProductDetail)
        {
            _BLLogicClass = bLProductDetail;
        }

        protected override List<SetupProductDeleteTalentEntity> GridSearch(ProductDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override ProductDetailEntity GetRecordDetail(ProductDetailEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override ProductDetailEntity InternalUpdateExistingDetails(ProductDetailEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Item hierarchy
    public class SetupProductDetailItemHierarchyController : GridController<SetupProductDetailItemHierarchyEntity, SetupProductDetailItemHierDefinitionEntity>
    {
        private readonly IBLSetupProductDetailItemHierarchy _BLLogicClass;

        public SetupProductDetailItemHierarchyController(IBLSetupProductDetailItemHierarchy blSetupProductDetailItemHierarchy)
        {
            _BLLogicClass = blSetupProductDetailItemHierarchy;
        }

        protected override List<SetupProductDetailItemHierDefinitionEntity> GridSearch(SetupProductDetailItemHierarchyEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }
        protected override SetupProductDetailItemHierarchyEntity GetRecordDetail(SetupProductDetailItemHierarchyEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(SetupProductDetailItemHierarchyEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupProductDetailItemHierarchyEntity InternalUpdateExistingDetails(SetupProductDetailItemHierarchyEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupProductDetailItemHierarchyEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }

    public class SetupProductDetailItemHierarchyTreeController : TreePageController<SetupProductDetailItemHierarchyTreeModel, SetupProductDetailItemHierarchyEntity>
    {
        private readonly IBLSetupProductDetailItemHierarchyList _BLLogicClass;

        public SetupProductDetailItemHierarchyTreeController(IBLSetupProductDetailItemHierarchyList bLSetupProductDetailItemHierarchy)
        {
            _BLLogicClass = bLSetupProductDetailItemHierarchy;
        }

        protected override SetupProductDetailItemHierarchyEntity GetRecordDetail(SetupProductDetailItemHierarchyEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupProductDetailItemHierarchyEntity> GridSearch(SetupProductDetailItemHierarchyEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupProductDetailItemHierarchyTreeModel> TreeSearch(SetupProductDetailItemHierarchyTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void CopyNodeAttribute(SetupProductDetailItemHierarchyTreeModel sourceObj, SetupProductDetailItemHierarchyTreeModel destinationObj)
        {
            destinationObj.NodeType = sourceObj.NodeType;
            destinationObj.ProductId = sourceObj.ProductId;
            destinationObj.ExtraInfo = sourceObj.ExtraInfo;
        }
    }

    public class SetupProductDetailItemHierDefinitionTreeController : TreePageController<SetupProductDetailItemHierDefinitionTreeModel, SetupProductDetailItemHierDefinitionEntity>
    {
        private readonly IBLSetupProductDetailItemHierDefinitionList _BLLogicClass;

        public SetupProductDetailItemHierDefinitionTreeController(IBLSetupProductDetailItemHierDefinitionList bLSetupProductDetailItemHierDefinition)
        {
            _BLLogicClass = bLSetupProductDetailItemHierDefinition;
        }

        protected override SetupProductDetailItemHierDefinitionEntity GetRecordDetail(SetupProductDetailItemHierDefinitionEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupProductDetailItemHierDefinitionEntity> GridSearch(SetupProductDetailItemHierDefinitionEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<SetupProductDetailItemHierDefinitionTreeModel> TreeSearch(SetupProductDetailItemHierDefinitionTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }
    }
    #endregion

    #region Streaming Dates
    public class SetupProductDetailStreamingDatesController : PageController<SetupProductDetailStreamingDatesEntity>
    {
        private readonly IBLSetupProductDetailStreamingDates _BLLogicClass;

        public SetupProductDetailStreamingDatesController(IBLSetupProductDetailStreamingDates bLProductDetailStreamingDates)
        {
            _BLLogicClass = bLProductDetailStreamingDates;
        }

        protected override List<SetupProductDetailStreamingDatesEntity> GridSearch(SetupProductDetailStreamingDatesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupProductDetailStreamingDatesEntity GetRecordDetail(SetupProductDetailStreamingDatesEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
    #endregion

    #region Multiple Product List
    public class SetupProductDetailMultiProdListController : PageController<SetupProductDetailMultiProductEntity>
    {
        private readonly IBLSetupProductDetailMultiProductList _BLLogicClass;

        public SetupProductDetailMultiProdListController(IBLSetupProductDetailMultiProductList blSetupProductDetailMultiProdList)
        {
            _BLLogicClass = blSetupProductDetailMultiProdList;
        }

        protected override List<SetupProductDetailMultiProductEntity> GridSearch(SetupProductDetailMultiProductEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override SetupProductDetailMultiProductEntity GetRecordDetail(SetupProductDetailMultiProductEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(SetupProductDetailMultiProductEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupProductDetailMultiProductEntity InternalUpdateExistingDetails(SetupProductDetailMultiProductEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupProductDetailMultiProductEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Revenue Allocation
    public class SetupProductDetailRevAllocationController : PageController<SetupProductDetailRevAllocationEntity>
    {
        private readonly IBLSetupProductDetailRevAllocation _BLLogicClass;

        public SetupProductDetailRevAllocationController(IBLSetupProductDetailRevAllocation bLProductDetailRevenueAllocation)
        {
            _BLLogicClass = bLProductDetailRevenueAllocation;
        }

        protected override List<SetupProductDetailRevAllocationEntity> GridSearch(SetupProductDetailRevAllocationEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupProductDetailRevAllocationEntity GetRecordDetail(SetupProductDetailRevAllocationEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override SetupProductDetailRevAllocationEntity InternalUpdateExistingDetails(SetupProductDetailRevAllocationEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Talent List
    public class SetupProductDetailTalentListController : GridController<SetupProductTalentModelEntity, SetupProductTalentEntity>
    {
        private readonly IBLSetupProductTalentList _BLLogicClass;

        public SetupProductDetailTalentListController(IBLSetupProductTalentList bLSetupProductDetailTalentList)
        {
            _BLLogicClass = bLSetupProductDetailTalentList;
        }

        protected override List<SetupProductTalentEntity> GridSearch(SetupProductTalentModelEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupProductTalentModelEntity GetRecordDetail(SetupProductTalentModelEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override SetupProductTalentModelEntity InternalUpdateExistingDetails(SetupProductTalentModelEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.AddUpdateDelete(updatedEntity, message);
        }
    }
    #endregion

    #region Guild/Contract Setup 
    public class SetupProductGuildContractSetupController : GridController<SetupProductGuildContractSetupEntity, GuildContractSetupCalculationEntity>
    {
        private readonly IBLSetupProductGuildContractSetup _BLLogicClass;

        public SetupProductGuildContractSetupController(IBLSetupProductGuildContractSetup BLSetupProductGuildContractSetup)
        {
            _BLLogicClass = BLSetupProductGuildContractSetup;
        }

        protected override List<GuildContractSetupCalculationEntity> GridSearch(SetupProductGuildContractSetupEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override SetupProductGuildContractSetupEntity GetRecordDetail(SetupProductGuildContractSetupEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override SetupProductGuildContractSetupEntity InternalUpdateExistingDetails(SetupProductGuildContractSetupEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(searchContext, message);
        }
    }
    #endregion

    #region Copy Setup 
    public class SetupProductCopySetupController : PageController<SetupProductCopySetupEntity>
    {
        private readonly IBLSetupProductCopySetup _BLLogicClass;

        public SetupProductCopySetupController(IBLSetupProductCopySetup BLSetupProductCopySetup)
        {
            _BLLogicClass = BLSetupProductCopySetup;
        }

        protected override List<SetupProductCopySetupEntity> GridSearch(SetupProductCopySetupEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupProductCopySetupEntity GetRecordDetail(SetupProductCopySetupEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

    }
    #endregion

    #region Season
    public class SetupProductSeasonController : GridController<SetupProductSeasonEntity, SetupProductViewEpisodeEntity>
    {
        private readonly IBLSetupProductSeason _BLLogicClass;

        public SetupProductSeasonController(IBLSetupProductSeason BLSetupProductSeason)
        {
            _BLLogicClass = BLSetupProductSeason;
        }

        protected override List<SetupProductViewEpisodeEntity> GridSearch(SetupProductSeasonEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupProductSeasonEntity GetRecordDetail(SetupProductSeasonEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override SetupProductSeasonEntity InternalUpdateExistingDetails(SetupProductSeasonEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(searchContext, message);
        }
    }
    #endregion
}