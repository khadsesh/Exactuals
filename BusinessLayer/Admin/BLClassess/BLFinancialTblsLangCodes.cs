using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLFinancialTblsLangCodes : IBLFinancialTblsLangCodes
    {
        private readonly IFinancialTblsLangCodesRepository _FinancialLangCodesRepo;
        private readonly IFinancialTblsLangCodesAUDRepository _FinancialLangCodesAUDRepo;
        private readonly IFinancialTblsLangCodesDetailRepository _FinancialLangCodesDetailRepo;

        public BLFinancialTblsLangCodes(IFinancialTblsLangCodesRepository FinancialLangCodesRepo,
             IFinancialTblsLangCodesAUDRepository FinancialLangCodesAUDRepo,
             IFinancialTblsLangCodesDetailRepository FinancialLangCodesDetailRepo
           )
        {
            _FinancialLangCodesRepo = FinancialLangCodesRepo;
            _FinancialLangCodesAUDRepo = FinancialLangCodesAUDRepo;
            _FinancialLangCodesDetailRepo = FinancialLangCodesDetailRepo;

        }

        public List<FinancialTblsLangCodesEntity> GetFinancialLangCodesItem(FinancialTblsLangCodesEntity entity, ExceptionMessage message)
        { 

            MainViewModel<FinancialTblsLangCodesEntity> ModelData = _FinancialLangCodesRepo.GetSPData(new object { }, message);
            return ModelData.EntityList;
        }

        public void AddLangCodes(FinancialTblsLangCodesEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Add);
            MainViewModel<FinancialTblsLangCodesEntity> ModelData = _FinancialLangCodesAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public FinancialTblsLangCodesEntity UpdateLangCodes(FinancialTblsLangCodesEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Edit);
            MainViewModel<FinancialTblsLangCodesEntity> ModelData = _FinancialLangCodesAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        public void DeleteLangCodes(FinancialTblsLangCodesEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Delete);
            MainViewModel<FinancialTblsLangCodesEntity> ModelData = _FinancialLangCodesAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        private object SetSaveUpdateParams(FinancialTblsLangCodesEntity newEntity, char action)
        {
            object objparams = new
            {
                @Plang_cd = newEntity.LangCd,
                @Plang_nm = newEntity.LangNm,
                @PAction = action

            };
            return objparams;
        }

        public FinancialTblsLangCodesEntity GetFinancialTblsLangCodeDetail(FinancialTblsLangCodesEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Plang_cd = entity.LangCd

            };
            MainViewModel<FinancialTblsLangCodesEntity> ModelData = _FinancialLangCodesDetailRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }


    }

}
