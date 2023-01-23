using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLSecurityUser
    {
        List<SecurityUserEntity> SearchSecurityUser(SecurityUserEntity SearchContext, ExceptionMessage message);
        SecurityUserEntity SearchSecurityUserDetail(SecurityUserEntity SearchContext, ExceptionMessage message);
        void AddSecurityUser(SecurityUserEntity entity, ExceptionMessage message);
        SecurityUserEntity UpdateSecurityUser(SecurityUserEntity entity, ExceptionMessage message);
       
        List<SecurityUserEntity> SearchSecurityUserSupervisor(SecurityUserEntity SearchContext,ExceptionMessage message);
        List<SecurityUserEntity> SearchSecurityUserAssign(SecurityUserEntity SearchContext, ExceptionMessage message);
        void AddRemoveSecurityUserAssign(List<SecurityUserEntity> lstSecurityUserEntity, ExceptionMessage message);
        void UpdateSecurityUserContract(SecurityUserEntity SearchContext, ExceptionMessage message);
        void UpdateSecurityUserResidualContract(SecurityUserEntity SearchContext, ExceptionMessage message);
        void DeleteSecurityUserThroughEntity(SecurityUserEntity deleteEntity, ExceptionMessage message);
    }
}
