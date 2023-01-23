using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLSecurityWindow
    {
        List<SecurityWindowEntity> SearchSecurityWindow(SecurityWindowEntity SearchContext, ExceptionMessage message);       

        SecurityWindowEntity GetSecurityWindowDetail(SecurityWindowEntity SearchContext, ExceptionMessage message);
        SecurityWindowEntity ADUSecurityWindow(SecurityWindowEntity SearchContext, ExceptionMessage message);

        List<SecurityWindowEntity> GetSecurityWindowAssignStatus(SecurityWindowEntity SearchContext, ExceptionMessage message);
        void UpdateWindowAssignUnAssignStatus(SecurityWindowEntity SecurityUserEntity, ExceptionMessage message);
        
    }
}
