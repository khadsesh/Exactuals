using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLPaymentLetterTemplates
    {
        List<PaymentLetterTemplatesEntity> GetRecordList(PaymentLetterTemplatesEntity searchContext, ExceptionMessage message);
        PaymentLetterTemplatesEntity GetRecordDetail(PaymentLetterTemplatesEntity searchContext, ExceptionMessage message);
        void Add(PaymentLetterTemplatesEntity addEntity, ExceptionMessage message);
        PaymentLetterTemplatesEntity Update(PaymentLetterTemplatesEntity updateEntity, ExceptionMessage message);
        PaymentLetterTemplatesEntity Delete(PaymentLetterTemplatesEntity deleteEntity, ExceptionMessage message);
        List<PymtPreviewEntity> GetLetterPreview(PymtPreviewEntity SearchContext, ExceptionMessage message);
    }

    public interface IBLPymtListClauses
    {
        List<PymtListClausesEntity> GetRecordList(PymtListClausesEntity searchContext, ExceptionMessage message);
        List<PymtListClausesEntity> GetClausesRecordList(PymtListClausesEntity searchContext, ExceptionMessage message);
        void Add(PymtListClausesEntity addEntity, ExceptionMessage message);
        void Resequence(PymtListClausesEntity resequenceEntity, ExceptionMessage message);
        PymtListClausesEntity Delete(PymtListClausesEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLPymtMaintainClauses
    {
        List<PymtMaintainClausesEntity> GetRecordList(PymtMaintainClausesEntity searchContext, ExceptionMessage message);
        PymtMaintainClausesEntity GetRecordDetail(PymtMaintainClausesEntity searchContext, ExceptionMessage message);
        void Add(PymtMaintainClausesEntity addEntity, ExceptionMessage message);
        PymtMaintainClausesEntity Update(PymtMaintainClausesEntity updateEntity, ExceptionMessage message);
        PymtMaintainClausesEntity Delete(PymtMaintainClausesEntity deleteEntity, ExceptionMessage message);
    }
}