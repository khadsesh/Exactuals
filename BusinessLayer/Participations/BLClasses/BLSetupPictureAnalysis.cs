using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace BusinessLayer.Participations.BLClasses
{
    #region Setup Picture Analysis Headings
    public class BLSetupPictureAnalysisHeadings : IBLSetupPictureAnalysisHeadings
    {
        private readonly ISetupPictureAnalysisHeadingsRepository _PictureAnalysisHeadingsRepo;
        private readonly ISetupPictureAnalysisHeadingsDetailRepository _PictureAnalysisHeadingsDetailRepo;
        private readonly ISetupPictureAnalysisHeadingsAUDRepository _PictureAnalysisHeadingsAUDRepo;
        private readonly ISetupPictureAnalysisHeadingsAssignRepository _PictureAnalysisHeadingsAssignRepo;
        private readonly ISetupPictureAnalysisHeadingsUnassignRepository _PictureAnalysisHeadingsUnassignRepo;
        private readonly ISetupPictureAnalysisHeadingsAssignRemoveRepository _PictureAnalysisHeadingsAssignRemoveRepo;

        public BLSetupPictureAnalysisHeadings(ISetupPictureAnalysisHeadingsRepository PictureAnalysisHeadingsRepo, ISetupPictureAnalysisHeadingsDetailRepository PictureAnalysisHeadingsDetailRepo, ISetupPictureAnalysisHeadingsAUDRepository PictureAnalysisHeadingsAUDRepo, ISetupPictureAnalysisHeadingsAssignRepository PictureAnalysisHeadingsAssignRepo, ISetupPictureAnalysisHeadingsUnassignRepository PictureAnalysisHeadingsUnassignRepo, ISetupPictureAnalysisHeadingsAssignRemoveRepository PictureAnalysisHeadingsAssignRemoveRepo)
        {
            _PictureAnalysisHeadingsRepo = PictureAnalysisHeadingsRepo;
            _PictureAnalysisHeadingsDetailRepo = PictureAnalysisHeadingsDetailRepo;
            _PictureAnalysisHeadingsAUDRepo = PictureAnalysisHeadingsAUDRepo;
            _PictureAnalysisHeadingsAssignRepo = PictureAnalysisHeadingsAssignRepo;
            _PictureAnalysisHeadingsUnassignRepo = PictureAnalysisHeadingsUnassignRepo;
            _PictureAnalysisHeadingsAssignRemoveRepo = PictureAnalysisHeadingsAssignRemoveRepo;
        }

        public List<SetupPictureAnalysisHeadingsTreeModel> GetRecordList(SetupPictureAnalysisHeadingsTreeModel searchContext, ExceptionMessage message)
        {
            return _PictureAnalysisHeadingsRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode }, true, message).EntityList;
        }

        public SetupPictureAnalysisHeadingsEntity GetRecordDetail(SetupPictureAnalysisHeadingsEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupPictureAnalysisHeadingsEntity> ModelData = _PictureAnalysisHeadingsDetailRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode, @Pcol_id = searchContext.ColumnId, @Plevel_ind = searchContext.Level, }, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SetupPictureAnalysisHeadingsEntity addEntity, ExceptionMessage message)
        {
            _PictureAnalysisHeadingsAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
        }

        public SetupPictureAnalysisHeadingsEntity Delete(SetupPictureAnalysisHeadingsEntity deleteEntity, ExceptionMessage message)
        {
            return _PictureAnalysisHeadingsAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message).Entity;
        }

        public SetupPictureAnalysisHeadingsEntity Update(SetupPictureAnalysisHeadingsEntity updateEntity, ExceptionMessage message)
        {
            return _PictureAnalysisHeadingsAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(SetupPictureAnalysisHeadingsEntity entity, char action)
        {
            return new
            {
                @Prpt_cd = entity.RptCode,
                @Pcol1_id = entity.Column1Id,
                @Pcol2_id = entity.Column2Id,
                @Pcol3_id = entity.Column3Id,
                @Plevel_ind = entity.Level,
                @Pdesc = entity.Description,
                @Psp_ind = entity.SpIndicator,
                @PAction = action
            };
        }

        public List<SetupPictureAnalysisHeadingsEntity> GetAssignUnassignList(SetupPictureAnalysisHeadingsEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.UnassignInd)
            {
                MainViewModel<SetupPictureAnalysisHeadingsEntity> ModelData = _PictureAnalysisHeadingsUnassignRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode, @Pcol1_id = searchContext.Column1Id, @Pcol2_id = searchContext.Column2Id, @Pcol3_id = searchContext.Column3Id, @Pitem_cd_like = searchContext.ItemCodeLike, @Pitem_desc_like = searchContext.ItemDescLike }, true, message);
                return ModelData.EntityList;
            }
            else
            {
                MainViewModel<SetupPictureAnalysisHeadingsEntity> ModelData = _PictureAnalysisHeadingsAssignRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode, @Pcol1_id = searchContext.Column1Id, @Pcol2_id = searchContext.Column2Id, @Pcol3_id = searchContext.Column3Id }, true, message);
                return ModelData.EntityList;
            }
        }

        public void UpdateAssignUnassignList(SetupPictureAnalysisHeadingsEntity entity, ExceptionMessage message)
        {
            List<PictureAnalysisAssignItemEntity> AssignItemsList = (from assign in entity.AssignRemoveEntity where assign.Mode select assign).ToList();
            List<PictureAnalysisAssignItemEntity> UnassignItemsList = (from remove in entity.AssignRemoveEntity where !remove.Mode select remove).ToList();
            int MaxLength = AssignItemsList.Count > UnassignItemsList.Count ? AssignItemsList.Count : UnassignItemsList.Count;
            object objparams;
            StringBuilder strErrorMsg = new StringBuilder();
            for (int i = 0; i < MaxLength; i++)
            {
                objparams = new
                {
                    @Prpt_cd = entity.RptCode,
                    @Pcol1_id = entity.Column1Id,
                    @Pcol2_id = entity.Column2Id,
                    @Pcol3_id = entity.Column3Id,
                    @PAitem_cd = (AssignItemsList.Count - 1) >= i ? AssignItemsList[i].AssignItemCode : null,
                    @PUitem_cd = (UnassignItemsList.Count - 1) >= i ? UnassignItemsList[i].UnassignItemCode : null,
                };
                MainViewModel<SetupPictureAnalysisHeadingsEntity> ModelData = _PictureAnalysisHeadingsAssignRemoveRepo.SaveUpdateDeleteSPData(objparams, true, message);
                if (!message.Status)
                    strErrorMsg.Append("<br>" + (AssignItemsList[i].AssignItemCode) + " - " + message.LastUserMessage);

            }
            if (strErrorMsg.ToString().Length > 0)
            {
                message.Fail();
                message.LastUserMessage = "Update Incomplete.<br>" + strErrorMsg.ToString();
            }
        }
    }
    #endregion

    #region Setup Stmt Picture Analysis Profitability Analysis
    public class BLSetupPictureAnalysisProfAnalysis : IBLSetupPictureAnalysisProfAnalysis
    {
        private readonly ISetupPictureAnalysisProfAnalysisListRepository _PictureAnalysisProfAnalysisListRepo;
        private readonly ISetupPictureAnalysisProfAnalysisDetailRepository _PictureAnalysisProfAnalysisDetailRepo;
        private readonly ISetupPictureAnalysisProfAnalysisAUDRepository _PictureAnalysisProfAnalysisAUDRepo;
        private readonly ISetupPictureAnalysisProfAnalysisResequenceRepository _PictureAnalysisProfAnalysisResequenceRepo;
        private readonly ISetupPictureAnalysisProfAnalysisAssignRepository _PictureAnalysisProfAnalysisAssignRepo;
        private readonly ISetupPictureAnalysisProfAnalysisUnassignRepository _PictureAnalysisProfAnalysisUnassignRepo;
        private readonly ISetupPictureAnalysisProfAnalysisAssignRemoveRepository _PictureAnalysisProfAnalysisAssignRemoveRepo;

        public BLSetupPictureAnalysisProfAnalysis(ISetupPictureAnalysisProfAnalysisListRepository PictureAnalysisProfAnalysisListRepo, ISetupPictureAnalysisProfAnalysisDetailRepository PictureAnalysisProfAnalysisDetailRepo, ISetupPictureAnalysisProfAnalysisAUDRepository PictureAnalysisProfAnalysisAUDRepo, ISetupPictureAnalysisProfAnalysisResequenceRepository PictureAnalysisProfAnalysisResequenceRepo, ISetupPictureAnalysisProfAnalysisAssignRepository PictureAnalysisProfAnalysisAssignRepo, ISetupPictureAnalysisProfAnalysisUnassignRepository PictureAnalysisProfAnalysisUnassignRepo, ISetupPictureAnalysisProfAnalysisAssignRemoveRepository PictureAnalysisProfAnalysisAssignRemoveRepo)
        {
            _PictureAnalysisProfAnalysisListRepo = PictureAnalysisProfAnalysisListRepo;
            _PictureAnalysisProfAnalysisDetailRepo = PictureAnalysisProfAnalysisDetailRepo;
            _PictureAnalysisProfAnalysisAUDRepo = PictureAnalysisProfAnalysisAUDRepo;
            _PictureAnalysisProfAnalysisResequenceRepo = PictureAnalysisProfAnalysisResequenceRepo;
            _PictureAnalysisProfAnalysisAssignRepo = PictureAnalysisProfAnalysisAssignRepo;
            _PictureAnalysisProfAnalysisUnassignRepo = PictureAnalysisProfAnalysisUnassignRepo;
            _PictureAnalysisProfAnalysisAssignRemoveRepo = PictureAnalysisProfAnalysisAssignRemoveRepo;
        }

        public List<SetupPictureAnalysisProfAnalysisEntity> GetRecordList(SetupPictureAnalysisProfAnalysisEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.AssignUnassignInd == "Assign")
                return _PictureAnalysisProfAnalysisAssignRepo.GetSPData(new { @Pexp_id = searchContext.ExpId }, true, message).EntityList;
            else if (searchContext.AssignUnassignInd == "Unassign")
                return _PictureAnalysisProfAnalysisUnassignRepo.GetSPData(new { @Pexp_id = searchContext.ExpId, @Pitem_cd_like = searchContext.ItemCodeLike, @Pitem_desc_like = searchContext.ItemDescLike }, true, message).EntityList;
            else
                return _PictureAnalysisProfAnalysisListRepo.GetSPData(new { @Pcaller_id = searchContext.CallerId }, true, message).EntityList;
        }

        public SetupPictureAnalysisProfAnalysisEntity GetRecordDetail(SetupPictureAnalysisProfAnalysisEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupPictureAnalysisProfAnalysisEntity> ModelData = _PictureAnalysisProfAnalysisDetailRepo.GetSPData(new { @Pexp_id = searchContext.ExpId }, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SetupPictureAnalysisProfAnalysisEntity addEntity, ExceptionMessage message)
        {
            _PictureAnalysisProfAnalysisAUDRepo.SaveUpdateDeleteSPData(SetParams(addEntity, BusinessUtilities.Add), true, message);
        }

        public SetupPictureAnalysisProfAnalysisEntity Delete(SetupPictureAnalysisProfAnalysisEntity deleteEntity, ExceptionMessage message)
        {
            return _PictureAnalysisProfAnalysisAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message).Entity;
        }

        public SetupPictureAnalysisProfAnalysisEntity Update(SetupPictureAnalysisProfAnalysisEntity updateEntity, ExceptionMessage message)
        {
            return _PictureAnalysisProfAnalysisAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetParams(SetupPictureAnalysisProfAnalysisEntity entity, char action)
        {
            return new
            {
                @Pexp_id = entity.ExpId,
                @Pdesc = entity.RowDescription,
                @PAction = action
            };
        }

        public SetupPictureAnalysisProfAnalysisEntity Resequence(SetupPictureAnalysisProfAnalysisEntity entity, ExceptionMessage message)
        {
            return _PictureAnalysisProfAnalysisResequenceRepo.SaveUpdateDeleteSPData(new { @PStr_Seq = entity.StringSequence }, true, message).Entity;
        }

        public void UpdateAssignUnassignList(SetupPictureAnalysisProfAnalysisEntity entity, ExceptionMessage message)
        {
            List<PictureAnalysisAssignItemEntity> AssignItemsList = (from assign in entity.AssignRemoveEntity where assign.Mode select assign).ToList();
            List<PictureAnalysisAssignItemEntity> UnassignItemsList = (from remove in entity.AssignRemoveEntity where !remove.Mode select remove).ToList();
            int MaxLength = AssignItemsList.Count > UnassignItemsList.Count ? AssignItemsList.Count : UnassignItemsList.Count;
            object objparams;
            StringBuilder strErrorMsg = new StringBuilder();
            for (int i = 0; i < MaxLength; i++)
            {
                objparams = new
                {
                    @Pexp_id = entity.ExpId,
                    @PAitem_cd = (AssignItemsList.Count - 1) >= i ? AssignItemsList[i].AssignItemCode : null,
                    @PUitem_cd = (UnassignItemsList.Count - 1) >= i ? UnassignItemsList[i].UnassignItemCode : null,
                };
                MainViewModel<SetupPictureAnalysisProfAnalysisEntity> ModelData = _PictureAnalysisProfAnalysisAssignRemoveRepo.SaveUpdateDeleteSPData(objparams, true, message);
                if (!message.Status)
                    strErrorMsg.Append("<br>" + (AssignItemsList[i].AssignItemCode) + " - " + message.LastUserMessage);

            }
            if (strErrorMsg.ToString().Length > 0)
            {
                message.Fail();
                message.LastUserMessage = "Update Incomplete.<br>" + strErrorMsg.ToString();
            }
        }
    }
    #endregion

    #region PictureAnalysis Schedule
    public class BLSetupPictureAnalysis : IBLSetupPictureAnalysis
    {
        private readonly ISetupPictureAnalysisListRepository _SetupPictureAnalysisListRepo;
        private readonly ISetupPictureAnalysisDetailRepository _SetupPictureAnalysisDetailRepo;
        private readonly ISetupPictureAnalysisAUDRepository _SetupPictureAnalysisAUDRepo;
        private readonly ISetupPictureAnalysisTemplateIdRepository _SetupPictureAnalysisTemplateIdRepo;
        private readonly ISetupPictureAnalysisSchedule1BLabelCodeListRepository _PictureAnalysisSchedule1BLabelCodeRepo;
        private readonly ISetupPictureAnalysisSchedule1BLabelCodeAUDRepository _PictureAnalysisSchedule1BLabelCodeAUDRepo;
        private readonly ISetupPictureAnalysisSchedule1BChannelListRepository _PictureAnalysisSchedule1BChannelRepo;
        private readonly ISetupPictureAnalysisSchedule1BChannelAUDRepository _PictureAnalysisSchedule1BChannelAUDRepo;
        private readonly ISetupPictureAnalysisSchedulePreviewRepository _SetupPictureAnalysisSchedulePreviewRepo;
        public BLSetupPictureAnalysis(ISetupPictureAnalysisListRepository SetupPictureAnalysisListRepo, ISetupPictureAnalysisDetailRepository SetupPictureAnalysisDetailRepo, ISetupPictureAnalysisAUDRepository SetupPictureAnalysisAUDRepo, ISetupPictureAnalysisTemplateIdRepository SetupPictureAnalysisTemplateIdRepo, ISetupPictureAnalysisSchedule1BLabelCodeListRepository PictureAnalysisSchedule1BLabelCodeRepo, ISetupPictureAnalysisSchedule1BLabelCodeAUDRepository PictureAnalysisSchedule1BLabelCodeAUDRepo, ISetupPictureAnalysisSchedule1BChannelListRepository PictureAnalysisSchedule1BChannelRepo, ISetupPictureAnalysisSchedule1BChannelAUDRepository PictureAnalysisSchedule1BChannelAUDRepo, ISetupPictureAnalysisSchedulePreviewRepository SetupPictureAnalysisSchedulePreviewRepo)
        {
            _SetupPictureAnalysisListRepo = SetupPictureAnalysisListRepo;
            _SetupPictureAnalysisDetailRepo = SetupPictureAnalysisDetailRepo;
            _SetupPictureAnalysisAUDRepo = SetupPictureAnalysisAUDRepo;
            _SetupPictureAnalysisTemplateIdRepo = SetupPictureAnalysisTemplateIdRepo;
            _PictureAnalysisSchedule1BLabelCodeRepo = PictureAnalysisSchedule1BLabelCodeRepo;
            _PictureAnalysisSchedule1BLabelCodeAUDRepo = PictureAnalysisSchedule1BLabelCodeAUDRepo;
            _PictureAnalysisSchedule1BChannelRepo = PictureAnalysisSchedule1BChannelRepo;
            _PictureAnalysisSchedule1BChannelAUDRepo = PictureAnalysisSchedule1BChannelAUDRepo;
            _SetupPictureAnalysisSchedulePreviewRepo = SetupPictureAnalysisSchedulePreviewRepo;
        }

        public List<SetupPictureAnalysisEntity> GetRecordList(SetupPictureAnalysisEntity searchContext, ExceptionMessage message)
        {
            List<SetupPictureAnalysisEntity> ModelData = new List<SetupPictureAnalysisEntity>();
            switch (searchContext.Mode)
            {
                case "LabelCode":
                    ModelData = _PictureAnalysisSchedule1BLabelCodeRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode, @Prow_nbr = searchContext.RowNumber, @Passign_ind = searchContext.AssignInd }, true, message, true).EntityList;
                    break;
                case "Channel":
                    ModelData = _PictureAnalysisSchedule1BChannelRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode, @Prow_nbr = searchContext.RowNumber, @Passign_ind = searchContext.AssignInd }, true, message, true).EntityList;
                    break;
                default:
                    if (searchContext.ShowIndicator != null)
                    {
                        ModelData = _SetupPictureAnalysisDetailRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode, @Prow_id = searchContext.RowNumber, @Pshow_ind = searchContext.ShowIndicator }, message).EntityList;
                    }
                    else
                        ModelData = _SetupPictureAnalysisListRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode }, message).EntityList;

                    break;
            }
            return ModelData;
        }

        public SetupPictureAnalysisEntity GetRecordDetail(SetupPictureAnalysisEntity searchContext, ExceptionMessage message)
        {
            SetupPictureAnalysisEntity ModelData = new SetupPictureAnalysisEntity();
            if (searchContext.DetailMode == "GetTemplateId")
            {
                MainViewModel<SetupPictureAnalysisEntity> SetupPictureAnalysisEntity = _SetupPictureAnalysisTemplateIdRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode }, message);
                ModelData = SetupPictureAnalysisEntity.EntityList != null ? SetupPictureAnalysisEntity.EntityList.FirstOrDefault() : null;
                return ModelData;
            }
            else
            {
                MainViewModel<SetupPictureAnalysisEntity> SetupPictureAnalysisEntity = _SetupPictureAnalysisDetailRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode, @Prow_id = searchContext.RowNumber, @Pshow_ind = searchContext.ShowIndicator }, message);
                ModelData = SetupPictureAnalysisEntity.EntityList != null ? SetupPictureAnalysisEntity.EntityList.FirstOrDefault() : null;
                return ModelData;
            }
        }

        public SetupPictureAnalysisEntity Update(SetupPictureAnalysisEntity updateEntity, ExceptionMessage message)
        {
            return _SetupPictureAnalysisAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        public void Add(SetupPictureAnalysisEntity newEntity, ExceptionMessage message)
        {
            _SetupPictureAnalysisAUDRepo.SaveUpdateDeleteSPData(SetParams(newEntity, BusinessUtilities.Add), true, message);
        }

        public SetupPictureAnalysisEntity Delete(SetupPictureAnalysisEntity deleteEntity, ExceptionMessage message)
        {
            return _SetupPictureAnalysisAUDRepo.SaveUpdateDeleteSPData(SetParams(deleteEntity, BusinessUtilities.Delete), true, message).Entity;
        }

        private object SetParams(SetupPictureAnalysisEntity newEntity, char v)
        {
            return new
            {
                @Prpt_cd = newEntity.RptCode,
                @Prow_id = newEntity.RowNumber,
                @Pdesc1 = newEntity.Description,
                @Pbrk_ind = newEntity.BreakoutIndicator ? 1 : 0,
                @Pindent_level = newEntity.IndentLevel,
                @Pterr_template_id = newEntity.TerrTemplateId,
                @Pterr_cd = newEntity.RegionCode,
                @Pr2m_str = newEntity.SourceCode,
                @Paction = v
            };
        }

        public void AssignUnassign(SetupPictureAnalysisEntity assignRemoveEntity, ExceptionMessage message)
        {
            switch (assignRemoveEntity.Mode)
            {
                case "LabelCode":
                    List<string> itemsToAssign = new List<string>();
                    List<string> itemsToRemove = new List<string>();
                    itemsToAssign = (from assignUnassignList in assignRemoveEntity.AssignRemoveEntity where assignUnassignList.Status == "A" select assignUnassignList.LblCode).ToList();
                    itemsToRemove = (from assignUnassignList in assignRemoveEntity.AssignRemoveEntity where assignUnassignList.Status == "U" select assignUnassignList.LblCode).ToList();
                    int MaxLength = itemsToAssign.Count > itemsToRemove.Count ? itemsToAssign.Count : itemsToRemove.Count;
                    object objparams;
                    for (int i = 0; i < MaxLength; i++)
                    {
                        objparams = new
                        {
                            @Prpt_cd = assignRemoveEntity.RptCode,
                            @Prow_nbr = assignRemoveEntity.RowNumber,
                            @PAlabel_cd = (itemsToAssign.Count - 1) >= i ? itemsToAssign[i].ToString() : null,
                            @PUlabel_cd = (itemsToRemove.Count - 1) >= i ? itemsToRemove[i].ToString() : null,
                        };
                        _PictureAnalysisSchedule1BLabelCodeAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
                    }
                    break;
                case "Channel":
                    List<string> itemsToAssignChannel = new List<string>();
                    List<string> itemsToRemoveChannel = new List<string>();
                    itemsToAssignChannel = (from assignUnassignList in assignRemoveEntity.AssignRemoveEntity where assignUnassignList.Status == "A" select assignUnassignList.DistId).ToList();
                    itemsToRemoveChannel = (from assignUnassignList in assignRemoveEntity.AssignRemoveEntity where assignUnassignList.Status == "U" select assignUnassignList.DistId).ToList();
                    int MaxLengthChannel = itemsToAssignChannel.Count > itemsToRemoveChannel.Count ? itemsToAssignChannel.Count : itemsToRemoveChannel.Count;
                    object objparamsChannel;
                    for (int i = 0; i < MaxLengthChannel; i++)
                    {
                        objparamsChannel = new
                        {
                            @Prpt_cd = assignRemoveEntity.RptCode,
                            @Prow_nbr = assignRemoveEntity.RowNumber,
                            @PAdist_id = (itemsToAssignChannel.Count - 1) >= i ? itemsToAssignChannel[i].ToString() : null,
                            @PUdist_id = (itemsToRemoveChannel.Count - 1) >= i ? itemsToRemoveChannel[i].ToString() : null,
                        };
                        _PictureAnalysisSchedule1BChannelAUDRepo.SaveUpdateDeleteSPData(objparamsChannel, true, message);
                    }
                    break;
                default: break;
            }
        }

        public List<SetupPictureAnalysisSchedulePreviewEntity> Preview(SetupPictureAnalysisSchedulePreviewEntity searchContext, ExceptionMessage message)
        {
            return _SetupPictureAnalysisSchedulePreviewRepo.GetSPData(new { @Prpt_cd = searchContext.RptCode, @Pcol_ind = searchContext.ColumnIndicator }, message).EntityList;
        }
    }
    #endregion
}
