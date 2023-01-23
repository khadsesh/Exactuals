using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace WebUILayer.Controllers.Common
{
    public class ProductSearchController : GridController<ProductDetailEntity, ProductGridModel>
    {
        private readonly IBLProductDetail _BLLogicClass;

        public ProductSearchController(IBLProductDetail blProductDetail)
        {
            _BLLogicClass = blProductDetail;
        }

        protected override List<ProductGridModel> GridSearch(ProductDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.SearchProductDetail(SearchContext, message);
        }

        protected override ProductDetailEntity GetRecordDetail(ProductDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (SearchContext.CalledFrom != "ResCommonProductSearch")
                return _BLLogicClass.GetProductDetail(SearchContext, message)[0];
            else
                return _BLLogicClass.GetProductDetailRes(SearchContext, message)[0];
        }
    }

    public class ProductSearchTreeController : TreePageController<ProductSearchTreeModel, ProductDetailEntity>
    {
        private readonly IBLProductSearch _BLProductSearchTree;
        private readonly IBLProductDetail _BLProductDetail;

        public ProductSearchTreeController(IBLProductSearch blProductSearchTree, IBLProductDetail blProductDetail)
        {
            _BLProductSearchTree = blProductSearchTree;
            _BLProductDetail = blProductDetail;
        }

        protected override List<ProductSearchTreeModel> TreeSearch(ProductSearchTreeModel searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLProductSearchTree.ProductSearchTreeView(searchContext, message);
        }

        protected override void CopyNodeAttribute(ProductSearchTreeModel sourceObj, ProductSearchTreeModel destinationObj)
        {
            destinationObj.ProductId = Convert.ToInt32(sourceObj.NodeId);
            destinationObj.ProductTitle = sourceObj.NodeDescription;
        }

        protected override ProductDetailEntity GetRecordDetail(ProductDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (SearchContext.CalledFrom != "ResCommonProductSearch")
                return _BLProductDetail.GetProductDetail(SearchContext, message)[0];
            else
                return _BLProductDetail.GetProductDetailRes(SearchContext, message)[0];
        }

        protected override List<ProductDetailEntity> GridSearch(ProductDetailEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
}