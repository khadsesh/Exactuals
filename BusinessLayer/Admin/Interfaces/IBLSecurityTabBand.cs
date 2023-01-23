using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLSecurityTabBand
    {
        List<SecurityTabBandEntity> GetWindowsTab(SecurityTabBandEntity entity, ExceptionMessage message);
        List<SecurityTabBandEntity> GetWindowsTabAssign(SecurityTabBandEntity entity, ExceptionMessage message);
        void AddRemoveWindowsTabAssign(List<SecurityTabBandEntity> lstSecurityTabBandEntity, ExceptionMessage message);
    }
}
