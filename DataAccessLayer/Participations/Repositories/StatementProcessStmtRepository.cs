using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class StatementProcessStmtRepository : GenericSPRepository<StatementProcessStmtEntity, npc_sp_par_int_stmt_preprocess_Result>, IStatementProcessStmtRepository
    {
        public StatementProcessStmtRepository() : base(ParProcNames.StatementProcessStmtList)
        {
        }
        protected override List<StatementProcessStmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_int_stmt_preprocess_Result> spResult)
        {
            return (from a in spResult
                    select new StatementProcessStmtEntity
                    {
                        ProcessStatementId = a.process_stmt_id,
                        NoColumnName1 = a.no_column_name1,
                        ProcessSequenceNumber = a.process_seq_nbr,
                        Calculate = a.calculate,
                        Statement = a.statement,
                        NetGrossIndicator = a.net_Gross_ind,
                        ParticipantDescription = a.part_desc,
                        PreviousCalculation = a.prev_calc,
                    }).ToList();
        }
    }

    public class StatementProcessStmtAUDRepository : GenericSPRepository<StatementProcessStmtEntity, npc_sp_par_upd_batreq_submit_Result>, IStatementProcessStmtAUDRepository
    {
        public StatementProcessStmtAUDRepository() : base(ParProcNames.StatementProcessStmtAUD)
        {
        }
    }
    public class StatementProcessStmtProdRepository : GenericSPRepository<StatementProcessStmtProductEntity, npc_sp_par_init_getstmt_prod_Result>, IStatementProcessStmtProdRepository
    {
        public StatementProcessStmtProdRepository() : base(ParProcNames.StatementProcessStmtProdList)
        {
        }
        protected override List<StatementProcessStmtProductEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_init_getstmt_prod_Result> spResult)
        {
            return (from a in spResult
                    select new StatementProcessStmtProductEntity
                    {
                        ProductId = a.product_id,
                        ProductTitle = a.product_Title,
                        DataFrom = a.no_column_name1,
                        ForPeriod = a.no_column_name2,
                        LastCalc = a.no_column_name3
                    }).ToList();
        }
    }

    public class StatementProcessStmtProdTypeRepository : GenericSPRepository<StatementProcessStmtEntity, npc_sp_com_getproducttype_Result>, IStatementProcessStmtProdTypeRepository
    {
        public StatementProcessStmtProdTypeRepository() : base(ParProcNames.StatementProcessStmtProdType)
        {
        }
        protected override List<StatementProcessStmtEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getproducttype_Result> spResult)
        {
            return (from a in spResult
                    select new StatementProcessStmtEntity
                    {
                        ProductType = a.Product_Type,
                        FamilyTitle = a.Family_Title,
                        FamilyMPMNumber = a.Family_MPM_Number,
                        ProductMPMNumber = a.Product_MPM_Number,
                        EpisodeTitle = a.Episode_Title,
                        EpisodeMPMNumber = a.Episode_MPM_Number,
                    }).ToList();
        }
    }
    public class StatementProcessStmtAUDProdRepository : GenericSPRepository<StatementProcessStmtEntity, npc_sp_par_init_updstmt_prod_Result>, IStatementProcessStmtAUDProdRepository
    {
        public StatementProcessStmtAUDProdRepository() : base(ParProcNames.StatementProcessStmtProdAUD)
        {
        }
    }
}