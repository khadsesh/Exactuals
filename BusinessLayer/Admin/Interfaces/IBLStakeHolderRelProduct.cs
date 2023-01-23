using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLStakeHolderRelProduct
    {
        List<StakeHolderRelProductEntity> GetStakeHolderRelProductDetail(StakeHolderRelProductEntity SearchContext, ExceptionMessage message);
    }
}
