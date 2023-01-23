using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLCodesGLItem : IBLCodesGLItem
    {
        private readonly ICodesGLItemRepository _CodesGLItemRepo;
        private readonly ICodesGLItemTreeDetailRepository _CodesGLItemTreeDetailRepo;
        private readonly ICodesGLItemDetailRepository _CodesGLItemDetailRepo;
        private readonly ICodesGLItemAUDRepository _CodesGLItemAUDRepo;
        private readonly ICodesGLItemAssignRepository _CodesGLItemAssignRepo;
        private readonly ICodesGLItemActivityDateRepository _CodesGLItemActivityDateRepo;
        private readonly ICodesGLItemActivityDateAUDRepository _CodesGLItemActivityDateAUDRepo;
        private readonly ICodesGLItemMoveToAUDRepository _CodesGLItemMoveToAUDRepo;
        private readonly ICodesGLItemUnAssignRepository _CodesGLItemUnAssignRepo;
        private readonly ICodesGLItemAssignUnAssignAUDRepository _CodesGLItemAssignUnAssignAUDRepo;


        public BLCodesGLItem(ICodesGLItemRepository CodesGLItemRepo, ICodesGLItemTreeDetailRepository CodesGLItemTreeDetailRepo, ICodesGLItemDetailRepository CodesGLItemDetailRepo, ICodesGLItemAUDRepository CodesGLItemAUDRepo, ICodesGLItemAssignRepository CodesGLItemAssignRepo, ICodesGLItemActivityDateRepository CodesGLItemActivityDateRepo, ICodesGLItemActivityDateAUDRepository CodesGLItemActivityDateAUDRepo, ICodesGLItemMoveToAUDRepository CodesGLItemMoveToAUDRepo, ICodesGLItemUnAssignRepository CodesGLItemUnAssignRepo, ICodesGLItemAssignUnAssignAUDRepository CodesGLItemAssignUnAssignAUDRepo)
        {
            _CodesGLItemRepo = CodesGLItemRepo;
            _CodesGLItemTreeDetailRepo = CodesGLItemTreeDetailRepo;
            _CodesGLItemDetailRepo = CodesGLItemDetailRepo;
            _CodesGLItemAUDRepo = CodesGLItemAUDRepo;
            _CodesGLItemAssignRepo = CodesGLItemAssignRepo;
            _CodesGLItemActivityDateRepo = CodesGLItemActivityDateRepo;
            _CodesGLItemActivityDateAUDRepo = CodesGLItemActivityDateAUDRepo;
            _CodesGLItemMoveToAUDRepo = CodesGLItemMoveToAUDRepo;
            _CodesGLItemUnAssignRepo = CodesGLItemUnAssignRepo;
            _CodesGLItemAssignUnAssignAUDRepo = CodesGLItemAssignUnAssignAUDRepo;
        }
        public List<CodesGLItemEntity> SearchCodesGLItem(CodesGLItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pitem_Cd = searchContext.ItemCode,
                @Pitem_Desc = searchContext.ItemDescription,
                @Pitem_category_Cd = searchContext.ItemCategoryCode,
                @PModuleType = searchContext.ModuleType,
                @Pstmt_id = searchContext.StatementId,
                @pgl_ind = searchContext.GLIND,
                @Pgl_Cd = searchContext.GLCode
            };
            MainViewModel<CodesGLItemEntity> ModelData = _CodesGLItemRepo.GetSPData(objparams,message);
            return ModelData.EntityList;
        }

        public List<CodesGLItemDetail> GetGLItemTreeDetail(CodesGLItemDetail searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pitem_cd = searchContext.ItemCode,
                @Pglitem_cd = searchContext.GLItemCode == null ? searchContext.ItemCode : searchContext.GLItemCode,
                @PDontDrop = 0
            };
            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemTreeDetailRepo.GetSPData(objparams,true,message);
            return ModelData.EntityList;
        }

        public List<CodesGLItemDetail> GetGLItemDetail(CodesGLItemDetail searchContext, ExceptionMessage message)
        {
            object objParams = new {
                @PItemCd = searchContext.ItemCode
            };
            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemDetailRepo.GetSPData(objParams, true,message);
            return ModelData.EntityList;
        }

        public void AddCodesGLItem(CodesGLItemDetail updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }
        public CodesGLItemDetail UpdateCodesGLItem(CodesGLItemDetail updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }

        public List<CodesGLItemDetail> SearchGLItemAssign(CodesGLItemDetail searchContext, ExceptionMessage message)
        {
            object objparams = new { @PItem_cd = searchContext.ItemCode};
            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemAssignRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public List<CodesGLItemDetail> GetItemCodeGLActivitityDateList(CodesGLItemDetail entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pitem_cd = entity.ItemCode
            };

            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemActivityDateRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public void UpdateItemCodeGLActivitityDateList(CodesGLItemDetail entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pitem_cd = entity.ItemCode,
                @peff_day_id = entity.EffectiveDate.HasValue ? Convert.ToDateTime(entity.EffectiveDate).ToString(BusinessUtilities.DateFormatyyyyMMdd) : null,
                @pexp_day_id = entity.ExpirationDate.HasValue ? Convert.ToDateTime(entity.ExpirationDate).ToString(BusinessUtilities.DateFormatyyyyMMdd): null,
                @pgl_str = ConvertGLItemsToString(entity.GLItemList)
            };

            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemActivityDateAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        public void UpdateItemCodeGLMoveToList(CodesGLItemDetail entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @PFromitem_cd = entity.MoveGLItem.FromItemCode,
                @PFromParentitem_cd = entity.MoveGLItem.FromParentItemCode,
                @PToitem_cd = entity.MoveGLItem.ToItemCode,
                @PTo_Item_level = entity.MoveGLItem.ToItemLevel
            };

            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemMoveToAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        private object SetSaveUpdateParams(CodesGLItemDetail newEntity, char v)
        {
            object objparams = new
            {
                @Pitem_cd = newEntity.ItemCode,
                @Pparent_item_cd = newEntity.ParentKey == null ? newEntity.ItemCode : newEntity.ParentKey,
                @Pparent_level_nbr = newEntity.ParentLevelNumber,
                @Pitem_desc = newEntity.ItemDescription,
                @Pevent_cd = newEntity.EventCode,
                @Pexpression_id = newEntity.ExpressionId == 0 ? null : newEntity.ExpressionId,
                @Pitem_category_cd = newEntity.ItemCategoryCode == 0? null : newEntity.ItemCategoryCode,
                @Puom_cd = newEntity.UnitOfMeasurementCode,
                @Pauto_ind = newEntity.AutoInd,
                @PSales_categ = newEntity.SalesCategoryCode,
                @Pstmt_section_cd = newEntity.StatementSectionCode,
                @Psection_oper = newEntity.SectionOperator,
                @Paction = v
            };
            return objparams;
        }

        private string ConvertGLItemsToString(List<CodesGLItemList> objGLItemList)
        {
            StringBuilder sb = new StringBuilder();
            foreach (CodesGLItemList objGLItem in objGLItemList)
            {
                sb.Append("~" + objGLItem.GLSourceCode.Trim() + "|" + objGLItem.GLCode.Trim());
            }
            return sb.ToString();
        }

        public List<CodesGLItemDetail> SearchGLItemUnAssign(CodesGLItemDetail searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pglsrc_cd = searchContext.GLSearchItemDescription.GLSourceCode,
                @Pgl_cd = searchContext.GLSearchItemDescription.GLCode,
                @Pgl_desc = searchContext.GLSearchItemDescription.GLDescription,
                @Plvl1 = searchContext.GLSearchItemDescription.Level1,
                @Plvl2 = searchContext.GLSearchItemDescription.Level2,
                @Plvl3 = searchContext.GLSearchItemDescription.Level3,
                @Plvl4 = searchContext.GLSearchItemDescription.Level4,
                @Plvl5 = searchContext.GLSearchItemDescription.Level5,
                @Plvl6 = searchContext.GLSearchItemDescription.Level6,
                @Pitem_cd = searchContext.GLSearchItemDescription.ItemCode,
                @PCount_ind = 0,
            };
            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemUnAssignRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public void DeleteCodesGLItemThroughEntity(CodesGLItemDetail deleteEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete);
            MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        public void UpdateItemCodeGLAssignUnAssignList(CodesGLItemDetail entity, ExceptionMessage message)
        {
            List<GLItemAssignRemove> GLItemsToAssign = new List<GLItemAssignRemove>();
            GLItemsToAssign = (from assign in entity.GLItemAssignRemove
                              where assign.Mode
                              select assign).ToList();
            List<GLItemAssignRemove> GLItemsToRemove = new List<GLItemAssignRemove>();
            GLItemsToRemove = (from remove in entity.GLItemAssignRemove
                               where !remove.Mode
                               select remove).ToList();
            int MaxLength = GLItemsToAssign.Count > GLItemsToRemove.Count ? GLItemsToAssign.Count : GLItemsToRemove.Count;
            object objparams;
            for (int i = 0; i < MaxLength; i++)
            {
                objparams = new
                {
                    @Pitem_cd = entity.ItemCode,
                    @Pgl_source_cd = entity.GLSearchItemDescription.GLSourceCode,
                    @Agl_src = (GLItemsToAssign.Count -1) >= i ? GLItemsToAssign[i].GLSource.Trim() : null,
                    @Agl_cd = (GLItemsToAssign.Count - 1) >= i ? GLItemsToAssign[i].GLCode.Trim() : null,
                    @Ugl_src = (GLItemsToRemove.Count - 1) >= i ? GLItemsToRemove[i].GLSource.Trim() : null,
                    @Ugl_cd = (GLItemsToRemove.Count - 1) >= i ? GLItemsToRemove[i].GLCode.Trim() : null
                };
                MainViewModel<CodesGLItemDetail> ModelData = _CodesGLItemAssignUnAssignAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            } 
        }
    }
}