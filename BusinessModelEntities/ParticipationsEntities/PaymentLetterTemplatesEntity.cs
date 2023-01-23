using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class PaymentLetterTemplatesEntity : PymtCommonEntity
    {
        public int Id { get; set; }
        public string Template { get; set; }
        public string Description { get; set; }
        public int? LogoCode { get; set; }
        public int SalutationCode { get; set; }
        public int ClosingCode { get; set; }
        public int? FinancialPayCode { get; set; }
        public int? PaymentMethodCode { get; set; }
        public int? DealTypeCode { get; set; }
    }

    public class PymtListClausesEntity : BaseEntity
    {
        public string Action { get; set; }
        public int TemplateId { get; set; }
        public int ClauseId { get; set; }
        public int? SequenceNumber { get; set; }
        public string ClauseName { get; set; }
        public string ClauseText { get; set; }
        public string StringSequence { get; set; }
    }

    public class PymtMaintainClausesEntity : PymtListClausesEntity
    {
        public bool? BoldIndicator { get; set; }
    }

    public class PymtPreviewEntity : PymtCommonEntity
    {
        public int TemplateId { get; set; }
        public string ClauseText { get; set; }
        public string CurrentDate { get; set; }
        public bool? BoldIndicator { get; set; }
        public string Signee { get; set; }
        public string LetterTitle1 { get; set; }
        public string LetterTitle2 { get; set; }
    }

    public class PymtCommonEntity : BaseEntity
    {
        public string Logo { get; set; }
        public string Salutation { get; set; }
        public string Closing { get; set; }
        public string Signature { get; set; }
        public string UserId { get; set; }
    }
}