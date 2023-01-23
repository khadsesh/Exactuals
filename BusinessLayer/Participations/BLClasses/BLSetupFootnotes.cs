using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLSetupFootnotes : IBLSetupFootnotes
    {
        private readonly ISetupFootnotesRepository _SetupFootnotesRepo;
        private readonly ISetupFootnotesIndListRepository _SetupFootnotesIndListRepo;
        private readonly ISetupFootnotesDetailRepository _SetupFootnotesDetailRepo;
        private readonly ISetupFootnotesAUDRepository _SetupFootnotesAUDRepo;
        private readonly ISetupFootnotesReseqRepository _SetupFootnotesReseqRepo;

        public BLSetupFootnotes(ISetupFootnotesRepository SetupFootnotesRepo, ISetupFootnotesDetailRepository SetupFootnotesDetailRepo, ISetupFootnotesIndListRepository SetupFootnotesIndListRepo, ISetupFootnotesAUDRepository SetupFootnotesAUDRepo, ISetupFootnotesReseqRepository SetupFootnotesReseqRepo)
        {
            _SetupFootnotesRepo = SetupFootnotesRepo;
            _SetupFootnotesDetailRepo = SetupFootnotesDetailRepo;
            _SetupFootnotesIndListRepo = SetupFootnotesIndListRepo;
            _SetupFootnotesAUDRepo = SetupFootnotesAUDRepo;
            _SetupFootnotesReseqRepo = SetupFootnotesReseqRepo;
        }

        public List<SetupFootnotesEntity> GetRecordList(SetupFootnotesEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<SetupFootnotesEntity> ModelData;
            switch (searchContext.Indicator)
            {
                case "List":
                    ModelData = _SetupFootnotesRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @Pday_id = searchContext.DayId, @Pcaller_id = searchContext.Indicator }, true, message);
                    setFootnoteDesc(ModelData.EntityList);
                    break;
                case "Detail":
                    ModelData = _SetupFootnotesDetailRepo.GetSPData(new { @Pfootnote_id = searchContext.FootnoteId }, true, message, true);
                    setFootnoteDesc(ModelData.EntityList);
                    break;
                default:
                    ModelData = _SetupFootnotesIndListRepo.GetSPData(new { @Pstmt_id = searchContext.StatementId, @ind = searchContext.Indicator, @footnote_id = searchContext.FootnoteId }, true, message, true);
                    break;
            }
            return ModelData.EntityList;
        }

        private void setFootnoteDesc(List<SetupFootnotesEntity> entityList)
        {
            foreach (SetupFootnotesEntity Entity in entityList)
            {
                if (Entity.FootnoteDesc != null)
                    Entity.FootnoteDesc = Entity.FootnoteDesc.Replace("[br]", "<br>");
            }
        }

        public void Add(SetupFootnotesEntity updateEntity, ExceptionMessage message)
        {
            _SetupFootnotesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public SetupFootnotesEntity Update(SetupFootnotesEntity updateEntity, ExceptionMessage message)
        {
            return _SetupFootnotesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        public SetupFootnotesEntity Delete(SetupFootnotesEntity updateEntity, ExceptionMessage message)
        {
            return _SetupFootnotesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Delete), true, message).Entity;
        }

        private object SetParams(SetupFootnotesEntity newEntity, char action)
        {
            if (newEntity.FootnoteDesc != null)
                newEntity.FootnoteDesc = newEntity.FootnoteDesc.Replace("\n", "[br]");
            return new
            {
                @Pfootnote_id = newEntity.FootnoteId,
                @Pstmt_id = newEntity.StatementId,
                @Pfrom_day_dt = newEntity.FromDayDate,
                @Pto_day_dt = newEntity.ToDayDate,
                @Pcolumn_nbr = newEntity.ColumnNumber,
                @Pstr = newEntity.StringSeq,
                @Pstr_ind = newEntity.Indicator,
                @Pfootnote_desc = newEntity.FootnoteDesc,
                @PAction = action
            };
        }

        public SetupFootnotesEntity Resequence(SetupFootnotesEntity reseqEntity, ExceptionMessage message)
        {
            return _SetupFootnotesReseqRepo.SaveUpdateDeleteSPData(new { @Pstmt_id = reseqEntity.StatementId, @Pday_id = reseqEntity.DayId, @PStr_Seq = reseqEntity.StringSeq }, true, message).Entity;
        }
    }
}