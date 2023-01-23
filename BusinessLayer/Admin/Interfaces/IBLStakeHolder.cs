using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLStakeHolder
    {
        List<StakeHolderEntity> SearchStakeHolder(StakeHolderEntity SearchContext, ExceptionMessage message);

        List<StakeHolderEntity> GetVendorDetails(StakeHolderEntity searchContext, ExceptionMessage message);

        StakeHolderEntity GetStakeHolderDetail(StakeHolderEntity searchContext, ExceptionMessage message);


        void AddStakeHolderDetail(StakeHolderEntity searchContext, ExceptionMessage message);
        StakeHolderEntity UpdateStakeHolderDetail(StakeHolderEntity searchContext, ExceptionMessage message);
        List<StakeholderPhoneEntity> GetStakeHolderCommonDetail(StakeholderPhoneEntity searchContext, ExceptionMessage message);
        List<StakeHolderCommonDetailEntity> GetStakeHolderAddressDetail(StakeHolderCommonDetailEntity searchContext, ExceptionMessage message);
        void DeleteStakeHolder(StakeHolderEntity stakeHolderEntity, ExceptionMessage message);

        List<StakeHolderCommonDetailEntity> GetStakeHolderAddressList(StakeHolderCommonDetailEntity searchContext, ExceptionMessage message);

    }

    public interface IBLStakeHolderRole
    {
        List<StakeHolderRoleEntity> GetStakeHolderRoles(StakeHolderRoleEntity searchContext, ExceptionMessage message);
        List<StakeHolderRoleEntity> GetStakeHolderRoleAssigned(StakeHolderRoleEntity searchContext, ExceptionMessage message);
        void AddRemoveStakeHolderRoleAssign(List<StakeHolderRoleEntity> lstStakeHolderRoleEntity, ExceptionMessage message);

        StakeHolderRoleEntity GetStakeHolderRoleDetail(StakeHolderRoleEntity searchContext, ExceptionMessage message);

        StakeHolderRoleEntity UpdateStakeHolderRoleDetail(StakeHolderRoleEntity searchContext, ExceptionMessage message);


    }

    public interface IBLStakeHolderAddress
    {
        StakeHolderCommonDetailEntity GetStakeHolderAddressDetail(StakeHolderCommonDetailEntity searchContext, ExceptionMessage message);
        StakeHolderCommonDetailEntity UpdateStakeholderAddressDetail(StakeHolderCommonDetailEntity updateEntity, ExceptionMessage message);
        void  NewStakeholderAddressDetail(StakeHolderCommonDetailEntity updateEntity, ExceptionMessage message);
        void DeleteStakeHolderThroughEntity(StakeHolderCommonDetailEntity deleteEntity, ExceptionMessage message);
    }
    public interface IBLStakeholderPhone
    {
        StakeholderPhoneEntity GetStakeholderPhoneDetails(StakeholderPhoneEntity searchContext, ExceptionMessage message);
        List<StakeholderPhoneEntity> GetStakeHolderCommonDetail(StakeholderPhoneEntity searchContext, ExceptionMessage message);
        StakeholderPhoneEntity UpdateStakeholderPhoneDetail(StakeholderPhoneEntity updateEntity, ExceptionMessage message);
        void NewStakeholderPhoneDetail(StakeholderPhoneEntity updateEntity, ExceptionMessage message);
        void DeleteStakeHolderPhoneThroughEntity(StakeholderPhoneEntity deleteEntity, ExceptionMessage message);

    }

    public interface IBLStakeholderEmail
    {
        List<StakeHolderEmailEntity> GetStakeHolderEmails(StakeHolderEmailEntity searchContext, ExceptionMessage message);

        StakeHolderEmailEntity GetStakeHolderEmailDetail(StakeHolderEmailEntity searchContext, ExceptionMessage message);
        StakeHolderEmailEntity UpdateStakeHolderEmailDetail(StakeHolderEmailEntity updateEntity, ExceptionMessage message);
        void AddStakeHolderEmailDetail(StakeHolderEmailEntity updateEntity, ExceptionMessage message);
        void DeleteStakeHolderEmailThroughEntity(StakeHolderEmailEntity deleteEntity, ExceptionMessage message);
    }
}
