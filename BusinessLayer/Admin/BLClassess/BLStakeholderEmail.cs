using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLStakeholderEmail : IBLStakeholderEmail
    {
        private readonly IStakeholderEmailRepository _StakeholderEmailRepo;
        private readonly IStakeholderEmailDetailRepository _StakeholderEmailDetailRepo;
        private readonly IStakeholderEmailDetailAUDRepository _StakeholderEmailDetailAUDRepo;

        public BLStakeholderEmail(
            IStakeholderEmailRepository StakeholderEmailRepo,
            IStakeholderEmailDetailRepository StakeholderEmailDetailRepo,
            IStakeholderEmailDetailAUDRepository StakeholderEmailDetailAUDRepo
            )
        {
            _StakeholderEmailRepo = StakeholderEmailRepo;
            _StakeholderEmailDetailRepo = StakeholderEmailDetailRepo;
            _StakeholderEmailDetailAUDRepo = StakeholderEmailDetailAUDRepo;
        }

        public void DeleteStakeHolderEmailThroughEntity(StakeHolderEmailEntity deleteEntity, ExceptionMessage message)
        {
            object objparams = SaveUpdateParams(deleteEntity, BusinessUtilities.Delete);
            MainViewModel<StakeHolderEmailEntity> ModelData = _StakeholderEmailDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public List<StakeHolderEmailEntity> GetStakeHolderEmails(StakeHolderEmailEntity searchContext, ExceptionMessage message)
        {
            object objparams = GetSearchParams(searchContext);
            return ((MainViewModel<StakeHolderEmailEntity>)_StakeholderEmailRepo.GetSPData(objparams, true, message)).EntityList;
        }


        public void AddStakeHolderEmailDetail(StakeHolderEmailEntity searchContext, ExceptionMessage message)
        {
            object objparams = SaveUpdateParams(searchContext, BusinessUtilities.Add);
            MainViewModel<StakeHolderEmailEntity> ModelData = _StakeholderEmailDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);

        }

        public StakeHolderEmailEntity UpdateStakeHolderEmailDetail(StakeHolderEmailEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<StakeHolderEmailEntity> ModelData = _StakeholderEmailDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            if (Convert.ToInt32(ModelData.SPStatus) == -1)
                ModelData.Message.LastUserMessage = ModelData.SPMessage;
            return ModelData.Entity;
        }

        private object GetSearchParams(StakeHolderEmailEntity searchContext)
        {
            object objparams = new
            {
                @Pstkid = searchContext.StakeholderId,
                @Pstkroleid = searchContext.StakeholderRoleId,
                @Pchk = BusinessUtilities.StackholderDetailTypeEmail,
                @Prolecd = searchContext.StakeholderRoleCode

            };
            return objparams;
        }

        private object SaveUpdateParams(StakeHolderEmailEntity searchContext, char action)
        {
            object objparams = new
            {
                @PStkid = searchContext.StakeholderId,
                @Pstkroleid = searchContext.StakeholderRoleId,
                @PEid = searchContext.EmailId,
                @POldroleid = searchContext.OldRoleId,
                @PEaddr = searchContext.EmailAddress,
                @PEcd = searchContext.SystemCode,                
                @Pmakedefault = searchContext.DefaultIndicator == null || searchContext.DefaultIndicator == false ? 0 : 1,
                @PAction = action
            };
            return objparams;
        }

        public StakeHolderEmailEntity GetStakeHolderEmailDetail(StakeHolderEmailEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PEid = searchContext.EmailId
            };

            MainViewModel<StakeHolderEmailEntity> ModelData = _StakeholderEmailDetailRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }
    }
}
