using BusinessLayer.Common;
using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLPaymentLetterTemplates : IBLPaymentLetterTemplates
    {
        private readonly IPaymentLetterTemplatesRepository _PaymentLetterTemplatesRepo;
        private readonly IPymtDetailRepository _PymtDetailRepo;
        private readonly IPymtAUDRepository _PymtAUDRepo;
        private readonly IPymtPreviewRepository _PymtPreviewRepo;

        public BLPaymentLetterTemplates
            (IPaymentLetterTemplatesRepository PaymentLetterTemplatesRepo, IPymtDetailRepository PymtDetailRepo, IPymtAUDRepository PymtAUDRepo, IPymtPreviewRepository PymtPreviewRepo)
        {
            _PaymentLetterTemplatesRepo = PaymentLetterTemplatesRepo;
            _PymtDetailRepo = PymtDetailRepo;
            _PymtAUDRepo = PymtAUDRepo;
            _PymtPreviewRepo = PymtPreviewRepo;
        }

        public List<PaymentLetterTemplatesEntity> GetRecordList(PaymentLetterTemplatesEntity searchContext, ExceptionMessage message)
        {
            return _PaymentLetterTemplatesRepo.GetSPData(new { }, true, message).EntityList;
        }

        public PaymentLetterTemplatesEntity GetRecordDetail(PaymentLetterTemplatesEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<PaymentLetterTemplatesEntity> ModelData = _PymtDetailRepo.GetSPData(new { @template_id = searchContext.Id }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(PaymentLetterTemplatesEntity updateEntity, ExceptionMessage message)
        {
            _PymtAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public PaymentLetterTemplatesEntity Update(PaymentLetterTemplatesEntity updateEntity, ExceptionMessage message)
        {
            return _PymtAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        public PaymentLetterTemplatesEntity Delete(PaymentLetterTemplatesEntity updateEntity, ExceptionMessage message)
        {
            return _PymtAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Delete), true, message).Entity;
        }

        private object SetParams(PaymentLetterTemplatesEntity newEntity, char action)
        {
            return new
            {
                @template_id = newEntity.Id,
                @template_name = newEntity.Template,
                @template_description = newEntity.Description,
                @logo_cd = newEntity.LogoCode,
                @salutation_cd = newEntity.SalutationCode,
                @closing_cd = newEntity.ClosingCode,
                @system_userid = newEntity.UserId,
                @financial_pay = newEntity.FinancialPayCode,
                @payment_method_cd = newEntity.PaymentMethodCode,
                @deal_type = newEntity.DealTypeCode,
                @Action = action
            };
        }

        public List<PymtPreviewEntity> GetLetterPreview(PymtPreviewEntity searchContext, ExceptionMessage message)
        {
            List<PymtPreviewEntity> modelData = new List<PymtPreviewEntity>();
            modelData = _PymtPreviewRepo.GetSPData(new { @ptemplate_id = searchContext.TemplateId }, message).EntityList;
            modelData.ForEach(list => list.ClauseText = list.ClauseText.HandleHTMLTags());
            return modelData;
        }
    }

    public class BLPymtListClauses : IBLPymtListClauses
    {
        private readonly IPymtListClausesRepository _PymtListClausesRepo;
        private readonly IPymtListClausesDetailRepository _PymtListClausesDetailRepo;
        private readonly IPymtListClausesAUDRepository _PymtListClausesAUDRepo;
        private readonly IPymtListClausesResequenceRepository _PymtListClausesResequenceRepo;
        private const string add = "Add";
        private const string delete = "Delete";

        public BLPymtListClauses
            (IPymtListClausesRepository PymtListClausesRepo, IPymtListClausesDetailRepository PymtListClausesDetailRepo, IPymtListClausesAUDRepository PymtListClausesAUDRepo, IPymtListClausesResequenceRepository PymtListClausesResequenceRepo)
        {
            _PymtListClausesRepo = PymtListClausesRepo;
            _PymtListClausesDetailRepo = PymtListClausesDetailRepo;
            _PymtListClausesAUDRepo = PymtListClausesAUDRepo;
            _PymtListClausesResequenceRepo = PymtListClausesResequenceRepo;
        }

        public List<PymtListClausesEntity> GetRecordList(PymtListClausesEntity searchContext, ExceptionMessage message)
        {
            return _PymtListClausesRepo.GetSPData(new { @template_id = searchContext.TemplateId }, true, message).EntityList;
        }

        public List<PymtListClausesEntity> GetClausesRecordList(PymtListClausesEntity searchContext, ExceptionMessage message)
        {
            return _PymtListClausesDetailRepo.GetSPData(SetParams(searchContext, add), true, message).EntityList;
        }

        public void Add(PymtListClausesEntity updateEntity, ExceptionMessage message)
        {
            _PymtListClausesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, add), true, message);
        }

        public PymtListClausesEntity Delete(PymtListClausesEntity updateEntity, ExceptionMessage message)
        {
            return _PymtListClausesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, delete), true, message).Entity;
        }

        private object SetParams(PymtListClausesEntity newEntity, string action)
        {
            return new
            {
                @action = action,
                @template_id = newEntity.TemplateId,
                @clause_id = newEntity.ClauseId
            };
        }

        public void Resequence(PymtListClausesEntity resequenceEntity, ExceptionMessage message)
        {
            _PymtListClausesResequenceRepo.SaveUpdateDeleteSPData(new
            {
                @ptemplate_id = resequenceEntity.TemplateId,
                @pstr_seq = resequenceEntity.StringSequence
            }, true, message);
        }
    }

    public class BLPymtMaintainClauses : IBLPymtMaintainClauses
    {
        private readonly IPymtMaintainClausesRepository _PymtMaintainClausesRepo;
        private readonly IPymtMaintainClausesDetailRepository _PymtMaintainClausesDetailRepo;
        private readonly IPymtMaintainClausesAUDRepository _PymtMaintainClausesAUDRepo;

        public BLPymtMaintainClauses
            (IPymtMaintainClausesRepository PymtMaintainClausesRepo, IPymtMaintainClausesDetailRepository PymtMaintainClausesDetailRepo, IPymtMaintainClausesAUDRepository PymtMaintainClausesAUDRepo)
        {
            _PymtMaintainClausesRepo = PymtMaintainClausesRepo;
            _PymtMaintainClausesDetailRepo = PymtMaintainClausesDetailRepo;
            _PymtMaintainClausesAUDRepo = PymtMaintainClausesAUDRepo;
        }

        public List<PymtMaintainClausesEntity> GetRecordList(PymtMaintainClausesEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<PymtMaintainClausesEntity> ModelData = _PymtMaintainClausesRepo.GetSPData(new { }, true, message);
            foreach (PymtMaintainClausesEntity Entity in ModelData.EntityList)
            {
                if (Entity.ClauseText != null)
                    Entity.ClauseText = Entity.ClauseText.Replace("[br]", " ");
            }
            return ModelData.EntityList;
        }

        public PymtMaintainClausesEntity GetRecordDetail(PymtMaintainClausesEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<PymtMaintainClausesEntity> ModelData = _PymtMaintainClausesDetailRepo.GetSPData(new { @clause_id = searchContext.ClauseId }, true, message, true);
            if (ModelData.EntityList[0].ClauseText != null)
                ModelData.EntityList[0].ClauseText = ModelData.EntityList[0].ClauseText.HandleHTMLTags().Replace("[br]", "<br>");
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(PymtMaintainClausesEntity updateEntity, ExceptionMessage message)
        {
            _PymtMaintainClausesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public PymtMaintainClausesEntity Update(PymtMaintainClausesEntity updateEntity, ExceptionMessage message)
        {
            return _PymtMaintainClausesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        public PymtMaintainClausesEntity Delete(PymtMaintainClausesEntity updateEntity, ExceptionMessage message)
        {
            return _PymtMaintainClausesAUDRepo.SaveUpdateDeleteSPData(SetParams(updateEntity, BusinessUtilities.Delete), true, message).Entity;
        }

        private object SetParams(PymtMaintainClausesEntity newEntity, char action)
        {
            if (newEntity.ClauseText != null)
                newEntity.ClauseText = newEntity.ClauseText.Replace("\n", "[br]");
            return new
            {
                @clause_id = newEntity.ClauseId,
                @clause_name = newEntity.ClauseName,
                @clause_description = newEntity.ClauseText,
                @bold = Convert.ToInt32(newEntity.BoldIndicator),
                @Action = action
            };
        }
    }
}