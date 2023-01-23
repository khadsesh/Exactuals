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
    public class BLFinancialGLCodes : IBLFinancialGLCodes
    {
        private readonly IFinancialGLCodesRepository _FinancialGLCodesRepo;
        private readonly IFinancialGLCodesDetailRepository _FinancialGLCodesDetailRepo;
        private readonly IFinancialGLCodesAUDRepository _FinancialGLCodesAUDRepo;
        private readonly IFinancialGLUpdateGLCodesRepository _FinancialGLUpdateGLCodesRepo;
        private readonly IFinancialGLUpdateGLCodesAUDRepository _FinancialGLUpdateGLCodesAUDRepo;

        public BLFinancialGLCodes(IFinancialGLCodesRepository FinancialGLCodesRepo, IFinancialGLCodesDetailRepository FinancialGLCodesDetailRepo, IFinancialGLCodesAUDRepository FinancialGLCodesAUDRepo, IFinancialGLUpdateGLCodesRepository FinancialGLUpdateGLCodesRepo, IFinancialGLUpdateGLCodesAUDRepository FinancialGLUpdateGLCodesAUDRepo)
        {
            _FinancialGLCodesRepo = FinancialGLCodesRepo;
            _FinancialGLCodesDetailRepo = FinancialGLCodesDetailRepo;
            _FinancialGLCodesAUDRepo = FinancialGLCodesAUDRepo;
            _FinancialGLUpdateGLCodesRepo = FinancialGLUpdateGLCodesRepo;
            _FinancialGLUpdateGLCodesAUDRepo = FinancialGLUpdateGLCodesAUDRepo;
        }

        public List<FinancialGLCodesEntity> GetFinancialGLCodesItem(FinancialGLCodesEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pglsrc_cd = searchContext.GLSourceCode,
                @Pgl_cd = searchContext.GLCode,
                @Pgl_desc = searchContext.GLDescription,
                @Plvl1 = searchContext.Level1,
                @Plvl2 = searchContext.Level2,
                @Plvl3 = searchContext.Level3,
                @Plvl4 = searchContext.Level4,
                @Plvl5 = searchContext.Level5,
                @Plvl6 = searchContext.Level6,
                @PDir = searchContext.Direction,
                @POld_gl_source_cd = searchContext.OldGLSourceCode,
                @POld_gl_cd = searchContext.OldGLCode,
                @PDebug = 0
            };
            MainViewModel<FinancialGLCodesEntity> ModelData = _FinancialGLCodesRepo.GetSPData(objparams, message);
            string temp = "";
            if (searchContext.Direction == "P" || searchContext.Direction == "L")
                foreach(FinancialGLCodesEntity FGLEntity in ModelData.EntityList)
                {
                    temp = FGLEntity.Level;
                    FGLEntity.Level = FGLEntity.GLDescription;
                    FGLEntity.GLDescription = temp;
                }
            return ModelData.EntityList;
        }

        public FinancialGLCodesEntity GetFinancialGLCodesDetail(FinancialGLCodesEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pgl_source_cd = searchContext.GLSourceCode,
                @Pgl_cd = searchContext.GLCode,
                @Peff_dt = searchContext.FormattedEffectiveDate,
                @PAction = BusinessUtilities.Edit
            };
            MainViewModel<FinancialGLCodesEntity> ModelData = _FinancialGLCodesDetailRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }

        public void AddFinancialGLCodes(FinancialGLCodesEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            MainViewModel<FinancialGLCodesEntity> ModelData = _FinancialGLCodesAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }
        public FinancialGLCodesEntity UpdateFinancialGLCodes(FinancialGLCodesEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new object();
            if (updateEntity.Flag == ActionFlags.ReActivate)
                objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.ReActivate);
            else
                objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<FinancialGLCodesEntity> ModelData = _FinancialGLCodesAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        public List<FinancialGLUpdateCodesEntity> GetFinancialGLUpdateGLCodesItem(FinancialGLCodesEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @gl_src_cd = searchContext.GLSourceCode,
                @Pgl_cd = searchContext.GLCode
            };
            MainViewModel<FinancialGLUpdateCodesEntity> ModelData = _FinancialGLUpdateGLCodesRepo.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public FinancialGLCodesEntity UpdateFinancialUpdateGLCodes(FinancialGLCodesEntity updateEntity, ExceptionMessage message)
        {
            string dataString = "";
            foreach (FinancialGLUpdateCodesEntity FUEntity in updateEntity.UpdateGLCodesDetails)
            {
                dataString = dataString + 
                    (FUEntity.GLCode.Trim() + "~" + 
                    (FUEntity.ReleaseToMarketCode == null ? "" : FUEntity.ReleaseToMarketCode.Trim() == "" ? "" : FUEntity.ReleaseToMarketCode.Trim()) + "~" +
                    (FUEntity.ReleaseToMarketCodeOverrideIndicator == 0 ? "" : FUEntity.ReleaseToMarketCodeOverrideIndicator.ToString()) + "~" +
                    ((FUEntity.TerritoryCode != null && FUEntity.TerritoryCode.Trim() != "") ? FUEntity.TerritoryCode.Trim() : "") + "~" +
                    (FUEntity.TerritoryCodeOverrideIndicator == 0 ? "" : FUEntity.TerritoryCodeOverrideIndicator.ToString()) + "~" +
                    (FUEntity.ExcludItemMappingIndicator ? "1" : "0") + "|"
                    );
            }
            object objparams = new {
                @pgl_source = updateEntity.GLSourceCode,
                @pgl_rows_str = dataString
            };
            MainViewModel<FinancialGLCodesEntity> ModelData = _FinancialGLUpdateGLCodesAUDRepo.SaveUpdateDeleteSPData(objparams, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(FinancialGLCodesEntity newEntity, char v)
        {
            object objparams = new
            {
                @Pgl_source_cd = newEntity.GLSourceCode,
                @Pgl_cd = newEntity.GLCode == "" ? null : newEntity.GLCode,
                @Plvl1 = newEntity.Level1 == "" ? null : newEntity.Level1,
                @Plvl2 = newEntity.Level2 == "" ? null : newEntity.Level2,
                @Plvl3 = newEntity.Level3 == "" ? null : newEntity.Level3,
                @Plvl4 = newEntity.Level4 == "" ? null : newEntity.Level4,
                @Plvl5 = newEntity.Level5 == "" ? null : newEntity.Level5,
                @Plvl6 = newEntity.Level6 == "" ? null : newEntity.Level6,
                @Pgl_desc  =newEntity.GLDescription,
                @Peff_dt = newEntity.FormattedEffectiveDate,
                @Pexp_dt = newEntity.FormattedExpirationDate,
                @Pr2m_cd = newEntity.ReleaseToMarketCode == "" ? null : newEntity.ReleaseToMarketCode,
                @Preverse_sign_ind = newEntity.ReverseSignIndicator,
                @Pexclude_item_mapping_ind = newEntity.ExcludItemMappingIndicator,
                @PAction = v
            };
            return objparams;
        }
    }
}
