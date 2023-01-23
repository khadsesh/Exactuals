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

    public class BLCodesMarketGroupMatrix : IBLCodesMarketGroupMatrix
    {
        private readonly ICodesMarketListRepository _CodesMarketListRepo;
        private readonly ICodesMarketGroupListRepository _CodesMarketGroupListRepo;
        private readonly ICodesMarketMatrixParticipantRepository _CodesMarketMatrixParticipantRepo;
        private readonly ICodesMarketMatrixResidualRepository _CodesMarketMatrixResidualRepo;
        private readonly ICodesMarketMatrixParticipantAUDRepository _CodesMarketGroupMatrixParticipantAUDRepo;
        private readonly ICodesMarketMatrixResidualAUDRepository _CodesMarketMatrixResidualAUDRepo;
        public BLCodesMarketGroupMatrix(
        ICodesMarketListRepository CodesMarketListRepo,
        ICodesMarketGroupListRepository CodesMarketGroupListRepo,
        ICodesMarketMatrixParticipantRepository CodesMarketMatrixParticipantRepo,
        ICodesMarketMatrixResidualRepository CodesMarketMatrixResidualRepo,
        ICodesMarketMatrixParticipantAUDRepository CodesMarketGroupMatrixParticipantAUDRepo,
        ICodesMarketMatrixResidualAUDRepository CodesMarketMatrixResidualAUDRepo
            )
        {
            _CodesMarketListRepo = CodesMarketListRepo;
            _CodesMarketGroupListRepo = CodesMarketGroupListRepo;
            _CodesMarketMatrixParticipantRepo = CodesMarketMatrixParticipantRepo;
            _CodesMarketMatrixResidualRepo = CodesMarketMatrixResidualRepo;
            _CodesMarketGroupMatrixParticipantAUDRepo = CodesMarketGroupMatrixParticipantAUDRepo;
            _CodesMarketMatrixResidualAUDRepo = CodesMarketMatrixResidualAUDRepo;
        }

        public void AddMarketGroupMatrix(CodesMarketGroupMatrixEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Add);
            MainViewModel<CodesMarketGroupMatrixEntity> ModelData = null;
            if (Convert.ToString(entity.ApplicationCode).Trim() == BusinessUtilities.Participation)
                   ModelData = _CodesMarketGroupMatrixParticipantAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            else if(Convert.ToString(entity.ApplicationCode).Trim() == BusinessUtilities.Residuals) 
                ModelData = _CodesMarketMatrixResidualAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }
        public void DeleteMarketGroupMatrix(CodesMarketGroupMatrixEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Delete);
            MainViewModel<CodesMarketGroupMatrixEntity> ModelData = null;
            if (Convert.ToString(entity.ApplicationCode).Trim() == BusinessUtilities.Participation)
                ModelData = _CodesMarketGroupMatrixParticipantAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
            else if (Convert.ToString(entity.ApplicationCode).Trim() == BusinessUtilities.Residuals)
                ModelData = _CodesMarketMatrixResidualAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public List<CodesMarketListEntity> GetMarketCodeList(CodesMarketGroupMatrixEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pmktind = entity.MarketIndicator,
            };
            MainViewModel<CodesMarketListEntity> ModelData = _CodesMarketListRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public List<CodesMarketGroupEntity> GetMarketGroupList(CodesMarketGroupMatrixEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pselind = entity.SelectIndicator,
            };
            MainViewModel<CodesMarketGroupEntity> ModelData = _CodesMarketGroupListRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public List<CodesMarketGroupMatrixEntity> GetMarketMatrixParticipant(CodesMarketGroupMatrixEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                
            };
            MainViewModel<CodesMarketGroupMatrixEntity> ModelData = _CodesMarketMatrixParticipantRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public List<CodesMarketGroupMatrixEntity> GetMarketMatrixResidual(CodesMarketGroupMatrixEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {

            };
            MainViewModel<CodesMarketGroupMatrixEntity> ModelData = _CodesMarketMatrixResidualRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        private object SetSaveUpdateParams(CodesMarketGroupMatrixEntity newEntity, char action)
        {
            object objparams = new
            {
                @mfm_cd = newEntity.MadeForMarketCode,
                @r2m_group_cd = newEntity.ReleaseToMarketGroupCode,               
                @PAction = action
            };

            return objparams;
        }
    }
}