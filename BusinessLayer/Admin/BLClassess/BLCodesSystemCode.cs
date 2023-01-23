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

    public class BLCodesSystemCode : IBLCodesSystemCode
    {
        private readonly ICodesSystemCodeTypeRepository _CodesSystemCodeTypeRepo;
        private readonly ICodesSystemCodeDetailRepository _CodesSystemCodeDetailRepo;
        private readonly ICodesSystemCodeDetailAUDRepository _CodesSystemCodeDetailAUDRepo;
        private readonly ICodesSystemCodeRepository _CodesSystemCodeRepo;
        public BLCodesSystemCode(
            ICodesSystemCodeTypeRepository CodesSystemCodeTypeRepo,
            ICodesSystemCodeDetailRepository CodesSystemCodeDetailRepo,
            ICodesSystemCodeDetailAUDRepository CodesSystemCodeDetailAUDRepo,
            ICodesSystemCodeRepository CodesSystemCodeRepo
            )
        {
            _CodesSystemCodeTypeRepo = CodesSystemCodeTypeRepo;
            _CodesSystemCodeDetailRepo = CodesSystemCodeDetailRepo;
            _CodesSystemCodeDetailAUDRepo = CodesSystemCodeDetailAUDRepo;
            _CodesSystemCodeRepo = CodesSystemCodeRepo;
        }

        public void AddSystemCodeDetail(CodesSystemCodeEntity searchContext, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Add);
            MainViewModel<CodesSystemCodeEntity> ModelData = _CodesSystemCodeDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public void DeleteSystemcodeDetail(object ID, ExceptionMessage exceptionMessage)
        {
            throw new NotImplementedException();
        }

        public CodesSystemCodeEntity GetMarketSystemCodeDetail(CodesSystemCodeEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @system_cd = searchContext.SystemCode,
                @eff_dt = searchContext.EffectiveDate
            };

            MainViewModel<CodesSystemCodeEntity> ModelData = _CodesSystemCodeDetailRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }

        public List<CodesSystemCodeEntity> GetMarketCodeTypeAll(CodesSystemCodeEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PActive = searchContext.Active,
            };

            MainViewModel<CodesSystemCodeEntity> ModelData = _CodesSystemCodeTypeRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public CodesSystemCodeEntity UpdateSystemCodeDetail(CodesSystemCodeEntity searchContext, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Edit);
            MainViewModel<CodesSystemCodeEntity> ModelData = _CodesSystemCodeDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }



        private object SetSaveUpdateParams(CodesSystemCodeEntity newEntity, char action)
        {

            object objparams = new
            {
                @PSyscd = newEntity.SystemCode,
                @PCodetype = newEntity.CodeTypeCode,
                @PCommon_cd = newEntity.CommonCode,
                @Pmax_len = newEntity.CodeLength,
                @Peff_dt = newEntity.EffectiveDate,
                @Pexp_dt = newEntity.ExpireDate,
                @PSort1 = newEntity.Sort1,
                @PSort2 = newEntity.Sort2,
                @Pexp_comment = newEntity.ExpireComment,
                @PCd_Desc = newEntity.SystemCodeDescription,
                @PAct_ind = newEntity.ActionIndicator,
                @PAction = action
            };
            return objparams;
        }

        public List<CodesSystemCodeEntity> GetMarketSystemCode(CodesSystemCodeEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PCodetype = searchContext.CodeTypeCode,
                @PActivity_ind = searchContext.Active
            };

            MainViewModel<CodesSystemCodeEntity> ModelData = _CodesSystemCodeRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }
    }
}