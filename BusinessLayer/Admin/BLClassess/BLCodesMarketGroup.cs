using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLCodesMarketGroup : IBLCodesMarketGroup
    {
       
        private readonly ICodesMarketGroupRepository _CodesMarketGroupRepo;
        private readonly ICodesMarketGroupListDetailRepository _CodesMarketGroupListDetailRepo;
        private readonly ICodesMarketGroupListDetailAUDRepository _CodesMarketGroupListDetailAUDRepo;
        private readonly ICodesMarketGroupAssignRepository _CodesMarketGroupAssignRepo;
        private readonly ICodesMarketGroupAssignAUDRepository _CodesMarketGroupAssignAUDRepo;
        public BLCodesMarketGroup(           
            ICodesMarketGroupRepository CodesMarketGroupRepo,
            ICodesMarketGroupListDetailRepository CodesMarketGroupListDetailRepo,
            ICodesMarketGroupListDetailAUDRepository CodesMarketGroupListDetailAUDRepo,
            ICodesMarketGroupAssignRepository    CodesMarketGroupAssignRepo,
            ICodesMarketGroupAssignAUDRepository CodesMarketGroupAssignAUDRepo
            )
        {
           
            _CodesMarketGroupRepo = CodesMarketGroupRepo;
            _CodesMarketGroupListDetailRepo = CodesMarketGroupListDetailRepo;
            _CodesMarketGroupListDetailAUDRepo = CodesMarketGroupListDetailAUDRepo;
            _CodesMarketGroupAssignRepo = CodesMarketGroupAssignRepo;
            _CodesMarketGroupAssignAUDRepo = CodesMarketGroupAssignAUDRepo;
        }
        

        public List<CodesMarketGroupEntity> GetMarketGroupListAll(CodesMarketGroupEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pselind = searchContext.SelectedIndicator,
                @r2m_group_cd = searchContext.R2mGroupCode
            };
            MainViewModel<CodesMarketGroupEntity> ModelData = _CodesMarketGroupRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public CodesMarketGroupEntity GetMarketGroupDetail(CodesMarketGroupEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pselind = searchContext.SelectedIndicator,
                @r2m_group_cd = searchContext.R2mGroupCode
            };
            MainViewModel<CodesMarketGroupEntity> ModelData = _CodesMarketGroupListDetailRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList[0];
        }

        public void AddMarketGroupDetail(CodesMarketGroupEntity addedEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(addedEntity, BusinessUtilities.Add);
            MainViewModel<CodesMarketGroupEntity> ModelData = _CodesMarketGroupListDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        public CodesMarketGroupEntity UpdateMarketGroupDetail(CodesMarketGroupEntity updatedEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updatedEntity, BusinessUtilities.Edit);
            MainViewModel<CodesMarketGroupEntity> ModelData = _CodesMarketGroupListDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(CodesMarketGroupEntity newEntity, char action)
        {
            object objparams = new
            {
                @Pselind = newEntity.SelectedIndicator,
                @r2m_group_cd = newEntity.R2mGroupCode,
                @r2m_group_desc = newEntity.R2mGroupDescription,
                @PAction = action
            };

            return objparams;
        }

        public void DeleteMarketGroupCode(CodesMarketGroupEntity deletedEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(deletedEntity, BusinessUtilities.Delete);
            MainViewModel<CodesMarketGroupEntity> ModelData = _CodesMarketGroupListDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        public List<CodesMarketGroupEntity> GetMarketGroupAssign(CodesMarketGroupEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pselind = entity.SelectedIndicator,
                @r2m_group_cd = entity.R2mGroupCode,
            };

            MainViewModel<CodesMarketGroupEntity> ModelData = _CodesMarketGroupAssignRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;

        }

        public void UpdateMarketGroupAssign(List<CodesMarketGroupEntity> lstEntity, ExceptionMessage message)
        {
            lstEntity.ForEach(marketGroupEntity =>
            {
                object objparams = new
                {
                    @Pselind = marketGroupEntity.SelectedIndicator,
                    @r2m_group_cd = marketGroupEntity.R2mGroupCode,
                    @r2m_cd_AS = marketGroupEntity.AssignMarketCode,
                    @r2m_cd_UA = marketGroupEntity.UnAssignMarketCode
                };
                MainViewModel<CodesMarketGroupEntity> ModelData = _CodesMarketGroupAssignAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
            });
        }
    }
}