using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLSecurityApplication
    {
        List<SecurityApplicationEntity> SearchSecurityApplication(SecurityApplicationEntity SearchContext, ExceptionMessage message);
        void AddSecurityApplication(SecurityApplicationEntity entity, ExceptionMessage message);
        SecurityApplicationEntity UpdateSecurityApplication(SecurityApplicationEntity entity, ExceptionMessage message);
        void DeleteSecurityApplicationById(object Id, ExceptionMessage message);
    }
}
