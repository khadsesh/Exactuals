using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Linq;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class ProductDetailController : GridController<ProductDetailEntity, ProductGridModel>
    {
        private readonly IBLProductDetail _BLLogicClass;

        public ProductDetailController(IBLProductDetail blProductDetail)
        {
            _BLLogicClass = blProductDetail;
        }

        public IActionResult Index()
        {
            return View();
        }

        protected override List<ProductGridModel> GridSearch(ProductDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            if (SearchContext.ResultViewType == (int)BusinessLayer.Common.BusinessUtilities.SearchViewType.GridView)
                return _BLLogicClass.SearchProductDetail(SearchContext, message);
            else if (SearchContext.ResultViewType == (int)BusinessLayer.Common.BusinessUtilities.SearchViewType.HierarchicalOrTree)
            {
                int depth = 0;
                List<ProductGridModel> objData = _BLLogicClass.SearchProductDetail(SearchContext, message);
                if (objData.Count > 2100)
                    return objData;
                List<ProductTreeview> objTreeviewData = new List<ProductTreeview>();
                if (objData != null && objData.Count > 0)
                {
                    depth = objData.Max(o => o.Sort);
                    UpdateNodeParentPath(objData);
                    foreach (ProductGridModel p in objData.Where(o => o.Sort == 1))
                    {
                        ProductTreeview parentProduct = new ProductTreeview();
                        parentProduct.ProductId = p.ParentId;
                        parentProduct.ProductTitle = p.ProductTitle;
                        parentProduct.NodeFullPath = p.NodeFullPath;
                        parentProduct.ExpiredIndicator = p.ExpiredIndex;

                        GetChildProducts(2, parentProduct, objData, depth);

                        objTreeviewData.Add(parentProduct);
                    }
                }

                List<ProductGridModel> objOutData = new List<ProductGridModel>();
                objOutData.Add(new ProductGridModel { TreeViewData = objTreeviewData });
                return objOutData;
            }
            else
            {
                return new List<ProductGridModel>();
            }
        }

        private void UpdateNodeParentPath(List<ProductGridModel> objMasterData)
        {
            foreach (ProductGridModel p in objMasterData)
            {
                GetNodeFullPath(p, objMasterData);
            }
        }

        private void GetNodeFullPath(ProductGridModel p, List<ProductGridModel> objMasterData)
        {
            int nodeId = p.ChildId;
            int i = objMasterData.Count - 1;
            for (; i >= 0; i--)
            {
                if (objMasterData[i].ChildId == nodeId)
                {
                    p.NodeFullPath.Add(objMasterData[i].ChildId);
                    nodeId = objMasterData[i].ParentId;
                }
            }
            p.NodeFullPath.Reverse();

        }

        private List<ProductTreeview> GetChildProducts(int level, ProductTreeview parent, List<ProductGridModel> objMasterData, int depth)
        {
            List<ProductTreeview> objdata = new List<ProductTreeview>();
            foreach (ProductGridModel child in objMasterData.Where(o => o.ParentId == parent.ProductId && o.Sort == level))
            {
                ProductTreeview product = new ProductTreeview();
                product.ProductId = child.ChildId;
                product.ProductTitle = child.ProductTitle;
                product.NodeFullPath = child.NodeFullPath;
                product.ExpiredIndicator = child.ExpiredIndex;

                if (level < depth)
                    GetChildProducts(level + 1, product, objMasterData, depth);

                parent.ChildProduct.Add(product);
            }
            return objdata;
        }

        protected override ProductDetailEntity GetRecordDetail(ProductDetailEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetProductDetail(SearchContext, message)[0];
        }

        protected override ProductDetailEntity InternalUpdateExistingDetails(ProductDetailEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateProductDetail(updatedEntity, message);
            return updatedEntity;
        }
    }
}
