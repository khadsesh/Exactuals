using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class FinancialGLSourceRepository : GenericSPRepository<FinancialGLSourceEntity, npc_sp_com_getgl_srclst_Result>, IFinancialGLSourceRepository
    {
        public FinancialGLSourceRepository() : base(AdminProcNames.FinancialGLSourceRepository)
        {
        }

        protected override List<FinancialGLSourceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getgl_srclst_Result> spResult)
        {
            List<FinancialGLSourceEntity> objFinancialGLSourceList = new List<FinancialGLSourceEntity>();
            objFinancialGLSourceList = (from a in spResult
                                        select new FinancialGLSourceEntity
                                        {
                                            GLSourceCode = a.gl_source_cd,
                                            GLSourceDescription = a.gl_source_desc,
                                            TableColumn = a.table_column,
                                            FormattedEffectiveDate = a.eff_dt,
                                            FormattedExpirationDate = a.exp_dt
                                        }).ToList();
            return objFinancialGLSourceList;
        }
    }

    public class FinancialGLSourceDetailRepository : GenericSPRepository<FinancialGLSourceEntity, npc_sp_com_getgl_srcdetail_Result>, IFinancialGLSourceDetailRepository
    {
        public FinancialGLSourceDetailRepository() : base(AdminProcNames.FinancialGLSourceDetailRepository)
        {
        }

        protected override List<FinancialGLSourceEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getgl_srcdetail_Result> spResult)
        {
            List<FinancialGLSourceEntity> objFinancialGLSourceList = new List<FinancialGLSourceEntity>();
            objFinancialGLSourceList = (from a in spResult
                                        select new FinancialGLSourceEntity
                                        {
                                            GLSourceCode = a.gl_source_cd,
                                            GLSourceDescription = a.gl_source_desc,
                                            FormattedEffectiveDate = a.eff_dt,
                                            FormattedExpirationDate = a.exp_dt,
                                            Createdby = a.created_by,
                                            CreatedDate = a.created_dt,
                                            RevisedBy = a.revised_by,
                                            RevisedDate = a.revised_dt
                                        }).ToList();
            return objFinancialGLSourceList;
        }
    }

    public class FinancialGLSourceAUDRepository : GenericSPRepository<FinancialGLSourceEntity, npc_sp_com_updgl_srcdetail_Result>, IFinancialGLSourceAUDRepository
    {
        public FinancialGLSourceAUDRepository() : base(AdminProcNames.FinancialGLSourceAUDRepository)
        {
        }
    }
}
