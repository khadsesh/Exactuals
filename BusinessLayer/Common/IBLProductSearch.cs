using BusinessModelEntities.Common;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Common
{
    public interface IBLProductSearch
    {
        List<ProductSearchTreeModel> ProductSearchTreeView(ProductSearchTreeModel SearchContext, ExceptionMessage message);
    }
}