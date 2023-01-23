using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLStatementProcessStmt : IBLStatementProcessStmt
    {
        private readonly IStatementProcessStmtRepository _StatementProcessStmtRepo;
        private readonly IStatementProcessStmtAUDRepository _StatementProcessStmtUpdateRepo;
        private readonly IStatementProcessStmtProdRepository _StatementProcessStmtProdRepo;
        private readonly IStatementProcessStmtProdTypeRepository _StatementProcessStmtProdTypeRepo;
        private readonly IStatementProcessStmtAUDProdRepository _StatementProcessStmtAUDProdRepo;

        public BLStatementProcessStmt(IStatementProcessStmtRepository StatementProcessStmtRepo, IStatementProcessStmtAUDRepository StatementProcessStmtUpdateRepo, IStatementProcessStmtProdRepository StatementProcessStmtProdRepo, IStatementProcessStmtProdTypeRepository StatementProcessStmtProdTypeRepo, IStatementProcessStmtAUDProdRepository StatementProcessStmtAUDProdRepo)
        {
            _StatementProcessStmtRepo = StatementProcessStmtRepo;
            _StatementProcessStmtUpdateRepo = StatementProcessStmtUpdateRepo;
            _StatementProcessStmtProdRepo = StatementProcessStmtProdRepo;
            _StatementProcessStmtProdTypeRepo = StatementProcessStmtProdTypeRepo;
            _StatementProcessStmtAUDProdRepo = StatementProcessStmtAUDProdRepo;
        }

        public List<StatementProcessStmtEntity> GetRecordList(StatementProcessStmtEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.CalculationTypeData.ToUpper() == "CONTRACT TEST")
            {
                List<StatementProcessStmtEntity> StatementProcessStmtList = new List<StatementProcessStmtEntity>();
                MainViewModel<StatementProcessStmtProductEntity> ProductListEntity = _StatementProcessStmtProdRepo.GetSPData(new { @group_id = searchContext.GroupId }, false, message, true);
                int i = 0;
                ProductListEntity.EntityList.ForEach(d => { d.MyIndex = i; i++; });
                StatementProcessStmtList.Add(new StatementProcessStmtEntity { StatementProcessStmtProductList = ProductListEntity.EntityList }); ;
                return StatementProcessStmtList;
            }
            else
                return _StatementProcessStmtRepo.GetSPData(new { @pcont_Grp_id = searchContext.GroupId, @from_day = searchContext.FromDay, @to_day = searchContext.ToDay }, true, message, true).EntityList;
        }
        public StatementProcessStmtEntity Update(StatementProcessStmtEntity updateEntity, ExceptionMessage message)
        {
            StatementProcessStmtEntity ModelData = _StatementProcessStmtUpdateRepo.SaveUpdateDeleteSPData(new
            {
                @preq_id = DBNull.Value,
                @pgroupid = updateEntity.GroupId,
                @pdayid = updateEntity.DayId,
                @puserid = updateEntity.UserId,
                @pdept_cd = updateEntity.DepartmentCode,
                @pproduct_id = updateEntity.ProductId,
                @psch1_ind = 0,
                @pprof_ind = 0,
                @precon_ind = 0,
                @padj_ind = 1,
                @pcalc_Stmt_ind = 1,
                @pTempl_Analysis_ind = updateEntity.TemplateAnalysisIndicator,
                @pforce_recalc_ind = updateEntity.ForceRecalculateIndicator,
                @pprocess_mode = 0,
                @preq_Status = updateEntity.CalculationType,
                @phold_ind = 0,
                @ppriority = DBNull.Value,
                @pstmtstr = updateEntity.StatementString,
                @Presiduals_calc_ind = updateEntity.ResidualsCalculateIndicator,
                @PHVactivity_calc_ind = 0,
                @pcontract_test_product_id = updateEntity.ProductId,
                @pcontract_test_day_id = updateEntity.DataFromDayId,
                @pchild_prod_ind = 0,
                @Pcost_recon_rpt_ind = updateEntity.CostReconReportIndicator,
                @Pdrilldown_rpt_ind = updateEntity.DrilldownReportIndicator,
                @PPreload_rptdata_ind = updateEntity.PreloadReportDataIndicator
            }, false, message).Entity;
            if (message.Status && updateEntity.CalculationTypeData.ToUpper() == "CONTRACT TEST")
            {
                StatementProcessStmtEntity StatementProcessStmtEntity = _StatementProcessStmtAUDProdRepo.SaveUpdateDeleteSPData(new
                {
                    @group_id = updateEntity.GroupId,
                    @pproduct_id = updateEntity.ProductId,
                    @pdata_from_day_id = updateEntity.DataFromDayId,
                    @pfor_period_day_id = updateEntity.DayId
                }, false, message).Entity;
            }
            return ModelData;
        }
    }
}