using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    #region Product Detail
    public interface IBLProductDetail
    {
        ProductDetailEntity GetRecordDetail(ProductDetailEntity searchContext, ExceptionMessage message);
        ProductDetailEntity Update(ProductDetailEntity entity, ExceptionMessage message);
        List<SetupProductDeleteTalentEntity> GetRecordList(ProductDetailEntity searchContext, ExceptionMessage message);
    }
    #endregion

    #region Revenue Allocation
    public interface IBLSetupProductDetailRevAllocation
    {
        List<SetupProductDetailRevAllocationEntity> GetRecordList(SetupProductDetailRevAllocationEntity searchContext, ExceptionMessage message);
        SetupProductDetailRevAllocationEntity Update(SetupProductDetailRevAllocationEntity updateEntity, ExceptionMessage message);
    }
    #endregion

    #region Streaming Dates
    public interface IBLSetupProductDetailStreamingDates
    {
        List<SetupProductDetailStreamingDatesEntity> GetRecordList(SetupProductDetailStreamingDatesEntity searchContext, ExceptionMessage message);
    }
    #endregion

    #region Item hierarchy
    public interface IBLSetupProductDetailItemHierarchy
    {
        List<SetupProductDetailItemHierDefinitionEntity> GetRecordList(SetupProductDetailItemHierarchyEntity searchContext, ExceptionMessage message);
        SetupProductDetailItemHierarchyEntity GetRecordDetail(SetupProductDetailItemHierarchyEntity searchContext, ExceptionMessage message);
        void Add(SetupProductDetailItemHierarchyEntity entity, ExceptionMessage message);
        SetupProductDetailItemHierarchyEntity Update(SetupProductDetailItemHierarchyEntity entity, ExceptionMessage message);
        SetupProductDetailItemHierarchyEntity Delete(SetupProductDetailItemHierarchyEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLSetupProductDetailItemHierarchyList
    {
        List<SetupProductDetailItemHierarchyTreeModel> GetRecordList(SetupProductDetailItemHierarchyTreeModel searchContext, ExceptionMessage message);
    }

    public interface IBLSetupProductDetailItemHierDefinitionList
    {
        List<SetupProductDetailItemHierDefinitionTreeModel> GetRecordList(SetupProductDetailItemHierDefinitionTreeModel searchContext, ExceptionMessage message);
    }
    #endregion

    #region Multi Product List
    public interface IBLSetupProductDetailMultiProductList
    {
        List<SetupProductDetailMultiProductEntity> GetRecordList(SetupProductDetailMultiProductEntity searchContext, ExceptionMessage message);
        SetupProductDetailMultiProductEntity GetRecordDetail(SetupProductDetailMultiProductEntity searchContext, ExceptionMessage message);
        void Add(SetupProductDetailMultiProductEntity entity, ExceptionMessage message);
        SetupProductDetailMultiProductEntity Update(SetupProductDetailMultiProductEntity entity, ExceptionMessage message);
        SetupProductDetailMultiProductEntity Delete(SetupProductDetailMultiProductEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region Guild/Contract Setup 
    public interface IBLSetupProductGuildContractSetup
    {
        SetupProductGuildContractSetupEntity GetRecordDetail(SetupProductGuildContractSetupEntity searchContext, ExceptionMessage message);
        SetupProductGuildContractSetupEntity Update(SetupProductGuildContractSetupEntity entity, ExceptionMessage message);
    }
    #endregion

    #region Copy Setup 
    public interface IBLSetupProductCopySetup
    {
        SetupProductCopySetupEntity GetRecordDetail(SetupProductCopySetupEntity searchContext, ExceptionMessage message);
        List<SetupProductCopySetupEntity> GetRecordList(SetupProductCopySetupEntity searchContext, ExceptionMessage message);
    }
    #endregion

    #region Season
    public interface IBLSetupProductSeason
    {
        List<SetupProductViewEpisodeEntity> GetRecordList(SetupProductSeasonEntity searchContext, ExceptionMessage message);
        SetupProductSeasonEntity Update(SetupProductSeasonEntity entity, ExceptionMessage message);
    }
    #endregion
}