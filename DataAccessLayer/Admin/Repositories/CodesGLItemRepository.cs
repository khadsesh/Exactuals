using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class CodesGLItemRepository : GenericSPRepository<CodesGLItemEntity, npc_sp_com_getmkt_itemcodesrchlst_Result>, ICodesGLItemRepository
    {
        public CodesGLItemRepository() : base(AdminProcNames.CodesGLItemRepository)
        {
        }

        protected override List<CodesGLItemEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_itemcodesrchlst_Result> spResult)
        {
            List<CodesGLItemEntity> objCodesGLItemList = new List<CodesGLItemEntity>();
            objCodesGLItemList = (from a in spResult
                                  select new CodesGLItemEntity
                                  {
                                      ItemCode = a.item_cd,
                                      ItemDescription = a.item_desc,
                                      RootItem = a.root_item,
                                      LevelNumber = a.level_no,
                                      GLIND = a.GLIND,
                                      Hierarchy = a.hierarchy,
                                      StatementSectionCode = a.stmt_section_cd,
                                      SectionOperator = a.section_operator,
                                      StatementItemCode = a.stmt_item_cd,
                                      StatementItemDesc = a.stmt_item_desc,
                                      StatementId = a.stmt_id,
                                      VersionId = a.version_id
                                  }).ToList();
            return objCodesGLItemList;
        }
    }

    public class CodesGLItemTreeDetailRepository : GenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodegllst_Result>, ICodesGLItemTreeDetailRepository
    {
        public CodesGLItemTreeDetailRepository() : base(AdminProcNames.CodesGLItemTreeDetailRepository)
        {
        }

        protected override List<CodesGLItemDetail> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_itemcodegllst_Result> spResult)
        {
            List<CodesGLItemDetail> objGLItemDetailList = new List<CodesGLItemDetail>();
            int rowIndex = 0;
            objGLItemDetailList = (from a in spResult
                                   select new CodesGLItemDetail
                                   {
                                       MyIndex = rowIndex++,
                                       ChildKey = a.child_key,
                                       ParentKey = a.parent_key,
                                       ItemDescription = a.itmdesc,
                                       Level = a.lvl,
                                       TypeIndex = a.type_ind,
                                       Key1 = a.key1,
                                       Key2 = a.key2,
                                       GLIND = a.gl_ind
                                   }).ToList();
            return objGLItemDetailList;
        }
    }

    public class CodesGLItemDetailRepository : GenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodegldetail_Result>, ICodesGLItemDetailRepository
    {
        public CodesGLItemDetailRepository() : base(AdminProcNames.CodesGLItemDetailRepository)
        {
        }
        protected override List<CodesGLItemDetail> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_itemcodegldetail_Result> spResult)
        {
            List<CodesGLItemDetail> objGLItemDetailList = new List<CodesGLItemDetail>();
            objGLItemDetailList = (from a in spResult
                                   select new CodesGLItemDetail
                                   {
                                       ItemCode = a.No_column_name1,
                                       ParentLevelNumber = a.parent_level_nbr,
                                       ItemDescription = a.item_desc,
                                       EventCode = a.event_cd,
                                       ExpressionId = a.expression_id,
                                       ItemCategoryCode = a.item_category_cd,
                                       UnitOfMeasurementCode = a.unit_of_measurement_cd,
                                       AutoInd = a.auto_ind,
                                       SalesCategoryCode = a.sales_Category_Cd,
                                       StatementSectionCode = a.stmt_section_cd,
                                       SectionOperator = a.section_operator,
                                       Createdby = a.created_by,
                                       CreatedDate = a.created_dt,
                                       RevisedBy = a.revised_by,
                                       RevisedDate = a.revised_dt
                                   }).ToList();
            return objGLItemDetailList;
        }
    }

    public class CodesGLItemAUDRepository : GenericSPRepository<CodesGLItemDetail, npc_sp_com_updmkt_itemcodegldetail_Result>, ICodesGLItemAUDRepository
    {
        public CodesGLItemAUDRepository() : base(AdminProcNames.CodesGLItemAUDRepository)
        {
        }
    }

    public class CodesGLItemAssignRepository : GenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodeglassign_Result>, ICodesGLItemAssignRepository
    {
        public CodesGLItemAssignRepository() : base(AdminProcNames.CodesGLItemAssignRepository)
        {

        }

        protected override List<CodesGLItemDetail> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_itemcodeglassign_Result> spResult)
        {
            List<CodesGLItemDetail> objGLItemList = new List<CodesGLItemDetail>();
            objGLItemList = (from a in spResult
                             select new CodesGLItemDetail
                             {
                                 GLSourceCode = a.gl_source_cd,
                                 GLCode = a.gl_cd,
                                 LevelStr = a.lvl,
                                 GLDescription = a.gl_desc
                             }).ToList();

            return objGLItemList;
        }
    }

    public class CodesGLItemActivityDateRepository : GenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodeglActivityDtLst_Result>, ICodesGLItemActivityDateRepository
    {
        public CodesGLItemActivityDateRepository() : base(AdminProcNames.CodesGLItemActivityDateRepository)
        {
        }

        protected override List<CodesGLItemDetail> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_itemcodeglActivityDtLst_Result> spResult)
        {
            List<CodesGLItemDetail> objGLItemDetailList = new List<CodesGLItemDetail>();
            objGLItemDetailList = (from a in spResult
                                   select new CodesGLItemDetail
                                   {
                                       GLSourceCode = a.gl_source_cd,
                                       GLCode = a.gl_cd,
                                       LevelStr = a.lvl,
                                       FormattedEffectiveDate = a.eff_dt,
                                       FormattedExpirationDate = a.exp_dt,
                                       GLDescription = a.gl_desc
                                   }).ToList();
            return objGLItemDetailList;
        }
    }

    public class CodesGLItemActivityDateAUDRepository : GenericSPRepository<CodesGLItemDetail, npc_sp_com_updmkt_itemcodeglActivityDtLst_Result>, ICodesGLItemActivityDateAUDRepository
    {
        public CodesGLItemActivityDateAUDRepository() : base(AdminProcNames.CodesGLItemActivityDateAUDRepository)
        {
        }
    }

    public class CodesGLItemMoveToAUDRepository : GenericSPRepository<CodesGLItemDetail, npc_sp_com_updmkt_itemcodeglmove_Result>, ICodesGLItemMoveToAUDRepository
    {
        public CodesGLItemMoveToAUDRepository() : base(AdminProcNames.CodesGLItemMoveToAUDRepository)
        {
        }
    }

    public class CodesGLItemUnAssignRepository : GenericSPRepository<CodesGLItemDetail, npc_sp_com_getmkt_itemcodeglunassign_Result>, ICodesGLItemUnAssignRepository
    {
        public CodesGLItemUnAssignRepository() : base(AdminProcNames.CodesGLItemUnAssignRepository)
        {

        }

        protected override List<CodesGLItemDetail> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getmkt_itemcodeglunassign_Result> spResult)
        {
            List<CodesGLItemDetail> objGLItemList = new List<CodesGLItemDetail>();
            objGLItemList = (from a in spResult
                             select new CodesGLItemDetail
                             {
                                 GLSourceCode = a.gl_source_cd,
                                 GLCode = a.gl_cd,
                                 LevelStr = a.lvl,
                                 GLDescription = a.gl_desc
                             }).ToList();
            return objGLItemList;
        }
    }

    public class CodesGLItemAssignUnAssignAUDRepository : GenericSPRepository<CodesGLItemDetail, npc_sp_com_updmkt_itemcodeglassign_Result>, ICodesGLItemAssignUnAssignAUDRepository
    {
        public CodesGLItemAssignUnAssignAUDRepository() : base(AdminProcNames.CodesGLItemAssignUnAssignAUDRepository)
        {
        }
    }

}
