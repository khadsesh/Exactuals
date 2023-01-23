using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLFinancialGLSource : IBLFinancialGLSource
    {
        private readonly IFinancialGLSourceRepository _FinancialGLSourceRepo;
        private readonly IFinancialGLSourceDetailRepository _FinancialGLSourceDetailRepo;
        private readonly IFinancialGLSourceAUDRepository _FinancialGLSourceAUDRepo;

        public BLFinancialGLSource(IFinancialGLSourceRepository FinancialGLSourceRepo, IFinancialGLSourceDetailRepository FinancialGLSourceDetailRepo, IFinancialGLSourceAUDRepository FinancialGLSourceAUDRepo)
        {
            _FinancialGLSourceRepo = FinancialGLSourceRepo;
            _FinancialGLSourceDetailRepo = FinancialGLSourceDetailRepo;
            _FinancialGLSourceAUDRepo = FinancialGLSourceAUDRepo;
        }

        public List<FinancialGLSourceEntity> GetFinancialGLSourceItem(FinancialGLSourceEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Precent_ind = searchContext.RecentIndicator
            };
            MainViewModel<FinancialGLSourceEntity> ModelData = _FinancialGLSourceRepo.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public FinancialGLSourceEntity GetFinancialGLSourceDetail(FinancialGLSourceEntity searchContext, ExceptionMessage message)
        {
            object objparams = new {
                @Pgl_source_cd = searchContext.GLSourceCode,
                @Peff_dt = searchContext.FormattedEffectiveDate,
                @PAction = BusinessUtilities.Edit
            };
            MainViewModel<FinancialGLSourceEntity> ModelData = _FinancialGLSourceDetailRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }

        public void AddFinancialGLSource(FinancialGLSourceEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            MainViewModel<FinancialGLSourceEntity> ModelData = _FinancialGLSourceAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }
        public FinancialGLSourceEntity UpdateFinancialGLSource(FinancialGLSourceEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new object();
            if (updateEntity.Flag == ActionFlags.ReActivate)
                objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.ReActivate);
            else
                objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<FinancialGLSourceEntity> ModelData = _FinancialGLSourceAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(FinancialGLSourceEntity newEntity, char v)
        {
            object objparams = new
            {
                @Pgl_source_cd = newEntity.GLSourceCode,
                @Pgl_source_desc = newEntity.GLSourceDescription,
                @Peff_dt = newEntity.FormattedEffectiveDate,
                @Pexp_dt = newEntity.FormattedExpirationDate,
                @PAction = v
            };
            return objparams;
        }
    }
}
