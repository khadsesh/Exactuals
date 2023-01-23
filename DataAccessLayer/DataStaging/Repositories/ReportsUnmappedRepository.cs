using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.DataStaging.Repositories
{
    public class ReportsUnmappedRepository : GenericSPRepository<ReportsUnmappedEntity, npc_sp_stg_getsum_unglreplst_Result>, IReportsUnmappedRepository
    {
        public ReportsUnmappedRepository() : base(DataStagingProcNames.ReportsUnmappedRepository)
        {
        }

        protected override List<ReportsUnmappedEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsum_unglreplst_Result> spResult)
        {
            return (from a in spResult
                    select new ReportsUnmappedEntity
                    {
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        Sgenno = a.sgenno,
                        Sysnumid = a.sysnumid,
                        SysProd = a.sysprod,
                        TerrCode = a.terr_cd,
                        GlSourceCode = a.gl_source_cd,
                        GlCode = a.gl_code,
                        GlDescription = a.gl_desc,
                        DollarAmount = a.dollar_amt,
                        UnitAmount = a.unit_amount,
                        Exclude = a.exclude
                    }).ToList();
        }
    }

        public class ReportsUnmappedEmailRepository : GenericSPRepository<ReportsUnmappedEntity, npc_sp_stg_getsum_email_reports_Result>, IReportsUnmappedEmailRepository
        {
            public ReportsUnmappedEmailRepository() : base(DataStagingProcNames.ReportsUnmappedEmailRepository)
            {
            }
        }
    }
