using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    #region Setup Stmt Conversion
    public class BLStmtConversion : IBLStmtConversion
    {
        private readonly IStmtConversionRepository _StmtConversionRepo;
        private readonly IStmtConversionDetailRepository _StmtConversionDetailRepo;
        private readonly IStmtConversionAUDRepository _StmtConversionAUDRepo;
        private readonly IStmtConversionDateDetailRepository _StmtConversionDateDetailRepo;
        private readonly IStmtConversionDateAUDRepository _StmtConversionDateAUDRepo;
        private readonly IStmtConversionNPBEDetailRepository _StmtConversionNPBEDetailRepo;
        private readonly IStmtConversionNPBEAUDRepository _StmtConversionNPBEAUDRepo;
        private readonly IStmtConversionInterestDetailRepository _StmtConversionInterestDetailRepo;
        private readonly IStmtConversionInterestAUDRepository _StmtConversionInterestAUDRepo;

        public BLStmtConversion(IStmtConversionRepository StmtConversionRepo, IStmtConversionDetailRepository StmtConversionDetailRepo, IStmtConversionAUDRepository StmtConversionAUDRepo,
           IStmtConversionDateDetailRepository StmtConversionDateDetailRepo, IStmtConversionDateAUDRepository StmtConversionDateAUDRepo, IStmtConversionNPBEDetailRepository StmtConversionNPBEDetailRepo,
            IStmtConversionNPBEAUDRepository StmtConversionNPBEAUDRepo, IStmtConversionInterestDetailRepository StmtConversionInterestDetailRepo, IStmtConversionInterestAUDRepository StmtConversionInterestAUDRepo

            )
        {
            _StmtConversionRepo = StmtConversionRepo;
            _StmtConversionDetailRepo = StmtConversionDetailRepo;
            _StmtConversionAUDRepo = StmtConversionAUDRepo;
            _StmtConversionDateDetailRepo = StmtConversionDateDetailRepo;
            _StmtConversionDateAUDRepo = StmtConversionDateAUDRepo;
            _StmtConversionNPBEDetailRepo = StmtConversionNPBEDetailRepo;
            _StmtConversionNPBEAUDRepo = StmtConversionNPBEAUDRepo;
            _StmtConversionInterestDetailRepo = StmtConversionInterestDetailRepo;
            _StmtConversionInterestAUDRepo = StmtConversionInterestAUDRepo;
        }

        public List<StmtConversionEntity> GetRecordList(StmtConversionEntity searchContext, ExceptionMessage message)
        {
            return _StmtConversionRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId, @Pday_id = searchContext.ConversionPeriodEnding, @Pproduct_id = searchContext.ProductId }, message).EntityList;
        }

        public StmtConversionEntity GetRecordDetail(StmtConversionEntity searchContext, ExceptionMessage message)
        {
            StmtConversionEntity ModelData = new StmtConversionEntity();
            switch (searchContext.ActionType)
            {
                case "ConvDate":
                    MainViewModel<StmtConversionDateEntity> StmtConversionDateEntity = _StmtConversionDateDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId, @Pcall_id = searchContext.CallInd }, message);
                    ModelData.StmtConversionDateEntity = StmtConversionDateEntity.EntityList != null ? StmtConversionDateEntity.EntityList.FirstOrDefault() : null;
                    break;

                case "Breakeven":
                    MainViewModel<StmtConversionNPBEEntity> StmtConversionNPBEEntity = _StmtConversionNPBEDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId }, message);
                    ModelData.StmtConversionNPBEEntity = StmtConversionNPBEEntity.EntityList != null ? StmtConversionNPBEEntity.EntityList.FirstOrDefault() : null;
                    break;

                case "Interest":
                    MainViewModel<StmtConversionInterestEntity> StmtConversionInterestEntity = _StmtConversionInterestDetailRepo.GetSPData(new { @Pstmt_id = searchContext.StmtId }, true, message);
                    if ((int)StmtConversionInterestEntity.SPStatus == -1)
                    {
                        message.Fail();
                        message.LastUserMessage = "No Interest item found for this statement";
                    }
                    ModelData.StmtConversionInterestEntity = StmtConversionInterestEntity.EntityList != null ? StmtConversionInterestEntity.EntityList.FirstOrDefault() : null;
                    break;

                default:
                    MainViewModel<StmtConversionEntity> StmtConversionEntity = _StmtConversionDetailRepo.GetSPData(new
                    {
                        @Pstmt_id = searchContext.StmtId,
                        @Prow_nbr = searchContext.RowNumber,
                        @Pitem_cd = searchContext.StmtItemCode,
                        @Psource_cd = searchContext.SourceCode,
                        @pproduct_id = searchContext.ProductId
                    }, message);
                    ModelData = StmtConversionEntity.EntityList != null ? StmtConversionEntity.EntityList.FirstOrDefault() : null;
                    break;
            }
            return ModelData;
        }

        public StmtConversionEntity Update(StmtConversionEntity updateEntity, ExceptionMessage message)
        {
            StmtConversionEntity ModelData = new StmtConversionEntity();
            switch (updateEntity.ActionType)
            {
                case "ConvDate":
                    MainViewModel<StmtConversionDateEntity> StmtConversionDateEntity = _StmtConversionDateAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.StmtConversionDateEntity = StmtConversionDateEntity.EntityList != null ? StmtConversionDateEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "Breakeven":
                    MainViewModel<StmtConversionNPBEEntity> StmtConversionNPBEEntity = _StmtConversionNPBEAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.StmtConversionNPBEEntity = StmtConversionNPBEEntity.EntityList != null ? StmtConversionNPBEEntity.EntityList.FirstOrDefault() : null;
                    break;
                case "Interest":
                    MainViewModel<StmtConversionInterestEntity> StmtConversionInterestEntity = _StmtConversionInterestAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData.StmtConversionInterestEntity = StmtConversionInterestEntity.EntityList != null ? StmtConversionInterestEntity.EntityList.FirstOrDefault() : null;
                    break;
                default:
                    MainViewModel<StmtConversionEntity> StmtConversionEntity = _StmtConversionAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message);
                    ModelData = StmtConversionEntity.EntityList != null ? StmtConversionEntity.EntityList.FirstOrDefault() : null;
                    break;
            }
            return ModelData;
        }

        private object SetSaveUpdateParams(StmtConversionEntity newEntity, char v)
        {
            object objparams = new object();
            switch (newEntity.ActionType)
            {
                case "ConvDate":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StmtId,
                        @Pperiod_ending = newEntity.StmtConversionDateEntity.PeriodEndDate,
                        @Pconversion_date = newEntity.StmtConversionDateEntity.ConversionDate,
                        @Pbreakeven_date = newEntity.StmtConversionDateEntity.BreakevenDate,
                        @conv_stmt_nbr = newEntity.StmtConversionDateEntity.ConvStmtNbr
                    };
                    break;

                case "Breakeven":
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StmtId,
                        @Pgross_part_amt = newEntity.StmtConversionNPBEEntity.BreakevenGrspartAmt,
                        @PAcct_Gross_amt = newEntity.StmtConversionNPBEEntity.BrkAcctGrossAmt,
                        @Pbreakeven_date = newEntity.StmtConversionNPBEEntity.BreakevenDate
                    };
                    break;

                case "Interest":
                    objparams = new
                    {
                        @Pversion_id = newEntity.StmtConversionInterestEntity.VersionId,
                        @Pstmt_id = newEntity.StmtId,
                        @PIntbf_part_amt = newEntity.StmtConversionInterestEntity.ParticipationsAmount,
                        @PIntbf_Part_adm_fee = newEntity.StmtConversionInterestEntity.InterestbfPartAdmFee,
                        @PIntbf_Direct_Cost_amt = newEntity.StmtConversionInterestEntity.DirectCostAmount,
                        @PIntbf_Direct_Cost_Fee_amt = newEntity.StmtConversionInterestEntity.InterestBfDirectCostFeeAmount,
                        @PIntbf_termdeal_amt = newEntity.StmtConversionInterestEntity.IntrestBfTermDealAmount,
                        @PIntbf_termdeal_fee_amt = newEntity.StmtConversionInterestEntity.InterestBfTermDealFeeAmount,
                        @PIntbf_Recouped_principal = newEntity.StmtConversionInterestEntity.InterestBfRecoupedPrincipal,
                        @PIntbf_Unrecouped_principal = newEntity.StmtConversionInterestEntity.InterestBfUnrecoupedPrincipal,
                        @PIntbf_Recouped_Interest = newEntity.StmtConversionInterestEntity.InterestBfRecoupedInterest,
                        @PIntbf_Unrecouped_Interest = newEntity.StmtConversionInterestEntity.InterestBfUnrecoupedInterest,
                        @PIntbf_Producers_share = newEntity.StmtConversionInterestEntity.ProducerShareAmount,
                        @Pinterest_asof_dt = newEntity.StmtConversionInterestEntity.InterestAsOfDateFormatted
                    };
                    break;

                default:
                    objparams = new
                    {
                        @Pstmt_id = newEntity.StmtId,
                        @Prow_nbr = newEntity.RowNumber,
                        @Pitem_cd = newEntity.StmtItemCode,
                        @Pcal_source_cd = newEntity.CalSourceCode,
                        @Pday_id = newEntity.ConversionPeriodEnding,
                        @Psource_cd = newEntity.SourceCode,
                        @Pitd_amt = newEntity.ItdAmount,
                        @Pctrl_amt = newEntity.ControlAmount,
                        @Psource_amt = newEntity.SourceAmount,
                        @pproduct_id = newEntity.ProductId,
                        @PAction = v
                    };
                    break;
            }
            return objparams;
        }
    }

    public class BLSetupStmtConversionSourceUpdate : IBLSetupStmtConversionSourceUpdate
    {
        private readonly ISetupStmtConversionSourceUpdateAUDRepository _StmtConversionSourceUpdateAUDRepo;
        private readonly ISetupStmtConversionSourceUpdateDetailRepository _StmtConversionSourceUpdateDetailRepo;
        private readonly ISetupStmtConversionSourceUpdateListRepository _IStmtConversionSourceUpdateListRepo;

        public BLSetupStmtConversionSourceUpdate(ISetupStmtConversionSourceUpdateAUDRepository StmtConversionSourceUpdateAUDRepo, ISetupStmtConversionSourceUpdateDetailRepository StmtConversionSourceUpdateDetailRepo, ISetupStmtConversionSourceUpdateListRepository StmtConversionSourceUpdateListRepo)
        {
            _StmtConversionSourceUpdateAUDRepo = StmtConversionSourceUpdateAUDRepo;
            _StmtConversionSourceUpdateDetailRepo = StmtConversionSourceUpdateDetailRepo;
            _IStmtConversionSourceUpdateListRepo = StmtConversionSourceUpdateListRepo;
        }

        public List<SetupStmtConversionSourceUpdateEntity> GetRecordList(SetupStmtConversionSourceUpdateEntity SetupStmtConversionSourceUpdateEntity, ExceptionMessage message)
        {
            return _IStmtConversionSourceUpdateListRepo.GetSPData(new { @Pstmt_id = SetupStmtConversionSourceUpdateEntity.StatementId, @Pitem_cd = SetupStmtConversionSourceUpdateEntity.ItemCode }, message).EntityList;
        }

        public SetupStmtConversionSourceUpdateEntity GetRecordDetail(SetupStmtConversionSourceUpdateEntity SetupStmtConversionSourceUpdateEntity, ExceptionMessage message)
        {
            MainViewModel<SetupStmtConversionSourceUpdateEntity> ModelData = _StmtConversionSourceUpdateDetailRepo.GetSPData(new
            { @Pstmt_id = SetupStmtConversionSourceUpdateEntity.StatementId, @Pitem_cd = SetupStmtConversionSourceUpdateEntity.ItemCode }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SetupStmtConversionSourceUpdateEntity entity, ExceptionMessage message)
        {
            _StmtConversionSourceUpdateAUDRepo.SaveUpdateDeleteSPData(SetParams(entity, BusinessUtilities.Add), true, message);
        }

        public SetupStmtConversionSourceUpdateEntity Update(SetupStmtConversionSourceUpdateEntity entity, ExceptionMessage message)
        {
            return _StmtConversionSourceUpdateAUDRepo.SaveUpdateDeleteSPData(SetParams(entity, BusinessUtilities.Edit), true, message).Entity;
        }

        public SetupStmtConversionSourceUpdateEntity Delete(SetupStmtConversionSourceUpdateEntity entity, ExceptionMessage message)
        {
            return _StmtConversionSourceUpdateAUDRepo.SaveUpdateDeleteSPData(SetParams(entity, BusinessUtilities.Delete), true, message).Entity;
        }

        private object SetParams(SetupStmtConversionSourceUpdateEntity newEntity, char action)
        {
            return new
            {
                @Pstmt_id = newEntity.StatementId,
                @Pitem_cd = newEntity.ItemCode,
                @Psource_cd_old = newEntity.ConversionSourceCodeOld,
                @Psource_cd_new = newEntity.ConversionSourceCodeNew,
                @Prow_nbr = newEntity.RowNumber,
                @PAction = action
            };
        }
    }
}
#endregion