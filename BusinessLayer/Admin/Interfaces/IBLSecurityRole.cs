using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLSecurityRole
    {
        List<SecurityRoleEntity> GetSecurityRoles(SecurityRoleEntity entity, ExceptionMessage message);
        SecurityRoleEntity GetSecurityRoleDetail(SecurityRoleEntity entity, ExceptionMessage message);
        List<SecurityRoleEntity> GetSecurityRoleAssign(SecurityRoleEntity entity, ExceptionMessage message);
        void AddSecurityRole(SecurityRoleEntity entity, ExceptionMessage message);
        SecurityRoleEntity UpdateSecurityRole(SecurityRoleEntity entity, ExceptionMessage message);
        void UpadateSecurityRoleAssign(List<SecurityRoleEntity> lstSecurityRoleEntity, ExceptionMessage message);
        void DeleteSecurityRole(SecurityRoleEntity entity, ExceptionMessage message);


    }
}
