using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLCodesOtherItem: IBLCodesOtherItem
    {
        private readonly ICodesOtherItemRepository _CodesOtherItem;
        private readonly ICodesOtherItemDetailRepository _CodesOtherItemDetail;
        private readonly ICodesOtherItemUpdateRepository _CodesOtherItemUpdateRepository;
        private readonly IExpressionUpdateRepository _ExpressionUpdateRepository;
        private readonly IExpressionRepository _ExpressionRepository;
        public BLCodesOtherItem(ICodesOtherItemRepository CodesOtherItem, ICodesOtherItemDetailRepository CodesOtherItemDetail, ICodesOtherItemUpdateRepository CodesOtherItemUpdateRepository,
            IExpressionUpdateRepository ExpressionUpdateRepository, IExpressionRepository ExpressionRepository)
        {
            _CodesOtherItem = CodesOtherItem;
            _CodesOtherItemDetail = CodesOtherItemDetail;
            _CodesOtherItemUpdateRepository = CodesOtherItemUpdateRepository;
            _ExpressionUpdateRepository = ExpressionUpdateRepository;
            _ExpressionRepository = ExpressionRepository;
        }
        public List<CodesOtherItemEntity> GetOtherItemCodeList(CodesOtherItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pitem_cd = searchContext.ItemCode,
                @Pitem_desc = searchContext.ItemDescription,
                @Pitem_category=searchContext.ItemCategory
            };
            MainViewModel<CodesOtherItemEntity> ModelData = _CodesOtherItem.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }
        public CodesOtherItemEntity GetOtherItemCodeDetails(CodesOtherItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PItemCd = searchContext.ItemCode                
            };
            MainViewModel<CodesOtherItemEntity> ModelData = _CodesOtherItemDetail.GetSPData(objparams, true,message);            
            return ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null;
        }
        private object SetSaveUpdateParams(CodesOtherItemEntity searchContext, char add)
        {
            object objparams = new
            {
                @Pitem_cd = searchContext.ItemCode,
                @Pparent_item_cd = searchContext.ParentItemCode,
                @Pparent_level_nbr = searchContext.ParentLevelNumber,
                @Pitem_desc = searchContext.ItemDescription,
                @Pevent_cd = searchContext.EventCode,
                @Pexpression_id = searchContext.ExpressionId,
                @Pitem_category_cd = searchContext.ItemCategoryCode,
                @Puom_cd = searchContext.UnitOfMeasurementCode,
                @Pauto_ind = searchContext.AutoIndicator,
                @PDConstant=searchContext.DConstant,
                @PSConstant=searchContext.SConstant,
                @PNConstant=searchContext.NConstant,
                @Paction =add
            };

            return objparams;

        }
        public void NewOtherItemDetail(CodesOtherItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Add);
            MainViewModel<CodesOtherItemEntity> ModelData = _CodesOtherItemUpdateRepository.SaveUpdateDeleteSPData(objparams, true,message);
        }
        public CodesOtherItemEntity UpdateOtherDetail(CodesOtherItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateParams(searchContext, BusinessUtilities.Edit);
            MainViewModel<CodesOtherItemEntity> ModelData = _CodesOtherItemUpdateRepository.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }
        public void DeleteOtherItemCode(CodesOtherItemEntity deletedEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(deletedEntity, BusinessUtilities.Delete);
            MainViewModel<CodesOtherItemEntity> ModelData = _CodesOtherItemUpdateRepository.SaveUpdateDeleteSPData(objparams, true,message);
        }

        private object SetSaveUpdateExpressionParams(CodesOtherItemEntity searchContext, char add)
        {
            object objparams = new
            {
                @PId =searchContext.ItemCode,
                @Ptype=searchContext.Type,
                @Pexpression_id = searchContext.ExpressionId,
                @Pexpression_string= searchContext.Expression,
                @Pexpritem_string=searchContext.ItemString,
                @Paction = add
            };

            return objparams;

        }
        public void NewExpressionDetail(CodesOtherItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateExpressionParams(searchContext, BusinessUtilities.Add);
            MainViewModel<CodesOtherItemEntity> ModelData = _ExpressionUpdateRepository.SaveUpdateDeleteSPData(objparams, true,message);
        }
        public CodesOtherItemEntity UpdateExpressionDetail(CodesOtherItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateExpressionParams(searchContext, BusinessUtilities.Delete);
            MainViewModel<CodesOtherItemEntity> ModelData = _ExpressionUpdateRepository.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }
        public void DeleteExpressionDetail(CodesOtherItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateExpressionParams(searchContext, BusinessUtilities.Delete);
            MainViewModel<CodesOtherItemEntity> ModelData = _ExpressionUpdateRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }
        public List<CodesOtherItemEntity> ExpressionDetail(CodesOtherItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pitem_cd = searchContext.ItemCode,
                @pdispexpr = 1                
            };
            object objoutputparams = new
            {
                @expression = searchContext.Expression
            };
            MainViewModel<CodesOtherItemEntity> ModelData = _CodesOtherItem.GetSPData(objparams,objoutputparams, message);
            return ModelData.EntityList;
        }

        public CodesOtherItemEntity GetExpressionIdDetails(CodesOtherItemEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @item_cd = searchContext.ItemCode,
                @pdispexpr = 1
            };
            object objoutputparams = new
            {
                @expression = searchContext.Expression
            };
            MainViewModel<CodesOtherItemEntity> ModelData = _ExpressionRepository.GetSPData(objparams, objoutputparams, message);
            return ModelData.EntityList[0];
        }

    }
}
