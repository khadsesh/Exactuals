using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;


namespace DataAccessLayer.Admin.Repositories
{
    public class FinancialDBLocationRepository : GenericSPRepository<FinancialDBLocationEntity, npc_sp_com_getgl_dbloclst_Result>, IFinancialDBLocationRepository
    {
        public FinancialDBLocationRepository() : base(AdminProcNames.FinancialDBLocationRepository)
        {
        }

        protected override List<FinancialDBLocationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getgl_dbloclst_Result> spResult)
        {
            List<FinancialDBLocationEntity> objFinancialDBLocationList = new List<FinancialDBLocationEntity>();

            objFinancialDBLocationList = (from a in spResult
                                          select new FinancialDBLocationEntity
                                          {
                                              DbLocationCode = a.db_location_cd,
                                              DbLocationDescription = a.db_location_desc,
                                              ValueIndex = a.No_column_name1 == 1 ? true:false,
                                              TableName = a.table_name,
                                              ColumnName = a.column_name,
                                              UomCode = a.common_cd
                                          }).ToList();
            return objFinancialDBLocationList;
        }
    }

    public class FinancialDBLocationDetailRepository : GenericSPRepository<FinancialDBLocationEntity, npc_sp_com_getgl_dblocdetail_Result>, IFinancialDBLocationDetailRepository
    {
        public FinancialDBLocationDetailRepository() : base(AdminProcNames.FinancialDBLocationDetailRepository)
        {
        }

        protected override List<FinancialDBLocationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getgl_dblocdetail_Result> spResult)
        {
            List<FinancialDBLocationEntity> objFinancialDBLocationDetail = new List<FinancialDBLocationEntity>();
            objFinancialDBLocationDetail = (from a in spResult
                                            select new FinancialDBLocationEntity
                                            {
                                                DbLocationCode = a.db_location_cd,
                                                DbLocationDescription = a.db_location_desc,
                                                TableName = a.table_name,
                                                ColumnName = a.column_name,
                                                UomCode = a.uom_cd,
                                                ValueIndex = a.No_column_name1 == 1 ? true : false,
                                                Createdby = a.created_by,
                                                CreatedDate = a.created_dt,
                                                RevisedBy = a.revised_by,
                                                RevisedDate = a.revised_dt
                                            }).ToList();
            return objFinancialDBLocationDetail;
        }


    }

    public class FinancialDBLocationAUDRepository : GenericSPRepository<FinancialDBLocationEntity, npc_sp_com_updgl_dblocdetail_Result>, IFinancialDBLocationAUDRepository
    {
        public FinancialDBLocationAUDRepository() : base(AdminProcNames.FinancialDBLocationAUDRepository)
        {
        }
    }
}
