using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class CodesOtherItemListDetailRepository : GenericSPRepository<CodesOtherItemEntity, npc_sp_com_getmkt_itemcodeothlist_Result>, ICodesOtherItemRepository
    {
        public CodesOtherItemListDetailRepository() : base(AdminProcNames.CodesOtherItemListRepository)
        {

        }

        protected override List<CodesOtherItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_itemcodeothlist_Result> spResult)
        {
            List<CodesOtherItemEntity> objCodesOtherItemsList = new List<CodesOtherItemEntity>();

            objCodesOtherItemsList = (from a in spResult
                                      select new CodesOtherItemEntity
                                      {
                                          ItemCode = a.item_cd,
                                          ItemDescription = a.item_desc,
                                          ExpressionIndicator = a.expression,
                                          

                                  }).ToList();
            return objCodesOtherItemsList;
        }
    }
    public class CodesOtherItemDetailsRepository : GenericSPRepository<CodesOtherItemEntity, npc_sp_com_getmkt_itemcodeothdetail_Result>, ICodesOtherItemDetailRepository
    {
        public CodesOtherItemDetailsRepository() : base(AdminProcNames.CodesOtherItemDetailRepository)
        {

        }

        protected override List<CodesOtherItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_itemcodeothdetail_Result> spResult)
        {
            List<CodesOtherItemEntity> objCodesOtherItemsList = new List<CodesOtherItemEntity>();

            objCodesOtherItemsList = (from a in spResult
                                      select new CodesOtherItemEntity
                                      {
                                          ItemCode=a.item_cd,                                          
                                          ItemDescription=a.item_desc,
                                          EventCode=a.event_cd,
                                          ExpressionId=a.expression_id,
                                          ItemCategoryCode=a.item_category_cd,
                                          UnitOfMeasurementCode=a.unit_of_measurement_cd,
                                          AutoIndicator=a.auto_ind,
                                          Expression=a.expression,
                                          DConstant=a.Dconstant == "01/01/1900" ? null : a.Dconstant,
                                          NConstant=a.Nconstant,
                                          SConstant=a.Sconstant,
                                          Createdby = a.created_by,
                                          CreatedDate = a.created_dt,
                                          RevisedBy = a.revised_by,
                                          RevisedDate = a.revised_dt

                                      }).ToList();
            return objCodesOtherItemsList;
        }
    }

    public class CodesOtherItemUpdateRepository : GenericSPRepository<CodesOtherItemEntity, npc_sp_com_updmkt_itemcodeothdetail_Result>, ICodesOtherItemUpdateRepository
    {
        public CodesOtherItemUpdateRepository() : base(AdminProcNames.CodesOtherItemUpdateRepository)
        {
        }
    }
    public class CodesExpressionRepository : GenericSPRepository<CodesOtherItemEntity, sp_com_expression_Result>, IExpressionRepository
    {
        public CodesExpressionRepository() : base(AdminProcNames.CodesExpressionRepository)
        {

        }

        protected override List<CodesOtherItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<sp_com_expression_Result> spResult)
        {
            List<CodesOtherItemEntity> objCodesOtherItemsList = new List<CodesOtherItemEntity>();

            objCodesOtherItemsList = (from a in spResult
                                      select new CodesOtherItemEntity
                                      {     Expression=a.expression,
                                            ExpressionId=a.expr_id
                                      }).ToList();
            return objCodesOtherItemsList;
        }
    }
    public class CodesExpressionUpdateRepository : GenericSPRepository<CodesOtherItemEntity, npc_sp_com_updmkt_itmexpression_Result>, IExpressionUpdateRepository
    {
        public CodesExpressionUpdateRepository() : base(AdminProcNames.CodesExpressionUpdateRepository)
        {
        }
    }
}
