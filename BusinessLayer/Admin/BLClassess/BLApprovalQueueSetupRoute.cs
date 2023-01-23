using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLApprovalQueueSetupRoute : IBLApprovalQueueSetupRoute
    {
        private readonly IApprovalQueueSetupRouteRepository _ApprovalQueueSetupRouteRepository;
        private readonly IApprovalQueueSetupRouteDetailRepository _ApprovalRouteDetailRepository;
        private readonly IApprovalQueueSetupRouteAUDRepository _ApprovalQueueSetupRouteAUDRepository;

        public BLApprovalQueueSetupRoute(IApprovalQueueSetupRouteRepository ApprovalQueueSetupRouteRepo, IApprovalQueueSetupRouteDetailRepository ApprovalRouteSetupRouteDetailRepo, IApprovalQueueSetupRouteAUDRepository ApprovalQueueSetupRouteAUDRepo)
        {
            _ApprovalQueueSetupRouteRepository = ApprovalQueueSetupRouteRepo;
            _ApprovalRouteDetailRepository = ApprovalRouteSetupRouteDetailRepo;
            _ApprovalQueueSetupRouteAUDRepository = ApprovalQueueSetupRouteAUDRepo;
            //_ApprovalQueueSetupRouteDetailDropDownListRepository = ApprovalQueueSetupRouteDetailDropDownListRepo;
        }

        public List<ApprovalQueueSetupRouteEntity> GetApprovalQueueSetupRouteList(ApprovalQueueSetupRouteEntity searchContext, ExceptionMessage message)
        {
            object objparams = new object();
            MainViewModel<ApprovalQueueSetupRouteEntity> ModelData = _ApprovalQueueSetupRouteRepository.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public ApprovalQueueSetupRouteEntity GetApprovalQueueSetupRouteDetail(ApprovalQueueSetupRouteEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Proute_id = searchContext.RouteId
            };
            MainViewModel<ApprovalQueueSetupRouteEntity> ModelData = _ApprovalRouteDetailRepository.GetSPData(objparams, message);
            ModelData.EntityList[0].RouteId = searchContext.RouteId;
            return ModelData.EntityList[0];
        }

        public void AddApprovalQueueSetupRoute(ApprovalQueueSetupRouteEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            MainViewModel<ApprovalQueueSetupRouteEntity> ModelData = _ApprovalQueueSetupRouteAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public ApprovalQueueSetupRouteEntity UpdateApprovalQueueSetupRoute(ApprovalQueueSetupRouteEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<ApprovalQueueSetupRouteEntity> ModelData = _ApprovalQueueSetupRouteAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
       }

        public ApprovalQueueSetupRouteEntity DeleteApprovalQueueSetupRouteEntity(ApprovalQueueSetupRouteEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            MainViewModel<ApprovalQueueSetupRouteEntity> ModelData = _ApprovalQueueSetupRouteAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(ApprovalQueueSetupRouteEntity newEntity, char v)
        {
            object objparams = new
            {
                @Proute_id = newEntity.RouteId,
                @Proute_desc = newEntity.RouteDescription,
                @Pdept_cd = newEntity.ResponsibleDepartmentCode,
                @Proute_type_cd = newEntity.RouteTypeCode,
                @Pskill_level_cd = newEntity.SkillLevelCode,
                @Preview_by = newEntity.ReviewByCode,
                @PAction = v
            };
            return objparams;
        }
    }
}

