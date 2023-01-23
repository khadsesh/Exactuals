using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    #region Payment LetterTemplates
    public class PaymentLetterTemplatesRepository : GenericSPRepository<PaymentLetterTemplatesEntity, npc_sp_par_getcov_templlst_Result>, IPaymentLetterTemplatesRepository
    {
        public PaymentLetterTemplatesRepository() : base(ParProcNames.PaymentLetterTemplates)
        {
        }
        protected override List<PaymentLetterTemplatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_templlst_Result> spResult)
        {
            return (from a in spResult
                    select new PaymentLetterTemplatesEntity
                    {
                        Id = a.id,
                        Template = a.template,
                        Description = a.description,
                        Logo = a.logo,
                        Salutation = a.salutation,
                        Closing = a.closing,
                        Signature = a.signature
                    }).ToList();
        }
    }

    public class PymtDetailRepository : GenericSPRepository<PaymentLetterTemplatesEntity, npc_sp_par_getcov_templDetail_Result>, IPymtDetailRepository
    {
        public PymtDetailRepository() : base(ParProcNames.PymtDetail)
        {
        }
        protected override List<PaymentLetterTemplatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_templDetail_Result> spResult)
        {
            return (from a in spResult
                    select new PaymentLetterTemplatesEntity
                    {
                        Id = a.template_id,
                        Template = a.template_name,
                        Description = a.template_description,
                        LogoCode = a.logo_cd,
                        SalutationCode = a.salutation_cd,
                        ClosingCode = a.closing_cd,
                        UserId = a.system_userid,
                        FinancialPayCode = a.financial_pay,
                        PaymentMethodCode = a.payment_method_cd,
                        DealTypeCode = a.deal_type,
                        Createdby = a.created_by,
                        CreatedDate = Convert.ToString(a.created_dt),
                        RevisedBy = a.revised_by,
                        RevisedDate = Convert.ToString(a.revised_dt)
                    }).ToList();
        }
    }

    public class PymtAUDRepository : GenericSPRepository<PaymentLetterTemplatesEntity, npc_sp_par_updcov_templDetail_Result>, IPymtAUDRepository
    {
        public PymtAUDRepository() : base(ParProcNames.PymtAUD)
        {
        }
    }
    #endregion

    #region Payment LetterTemplates List Clauses
    public class PymtListClausesRepository : GenericSPRepository<PymtListClausesEntity, npc_sp_par_getcov_templclauselst_Result>, IPymtListClausesRepository
    {
        public PymtListClausesRepository() : base(ParProcNames.PymtListClauses)
        {
        }
        protected override List<PymtListClausesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_templclauselst_Result> spResult)
        {
            return (from a in spResult
                    select new PymtListClausesEntity
                    {
                      TemplateId = a.template_id,
                      ClauseId = a.clause_id,
                      SequenceNumber = a.sequence_number,
                      ClauseName = a.clause_name,
                      ClauseText = a.clause_text
                    }).ToList();
        }
    }

    public class PymtListClausesDetailRepository : GenericSPRepository<PymtListClausesEntity, npc_sp_par_getcov_templClauses_Result>, IPymtListClausesDetailRepository
    {
        public PymtListClausesDetailRepository() : base(ParProcNames.PymtListClausesDetail)
        {
        }
        protected override List<PymtListClausesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_templClauses_Result> spResult)
        {
            return (from a in spResult
                    select new PymtListClausesEntity
                    {
                    ClauseId = a.clause_id,
                    ClauseName = a.clause_name,
                    ClauseText = a.clause_text
                    }).ToList();
        }
    }

    public class PymtListClausesAUDRepository : GenericSPRepository<PymtListClausesEntity, npc_sp_par_UpdCov_templClauses_Result>, IPymtListClausesAUDRepository
    {
        public PymtListClausesAUDRepository() : base(ParProcNames.PymtListClausesAUD)
        {
        }
    }

    public class PymtListClausesResequenceRepository : GenericSPRepository<PymtListClausesEntity, npc_sp_par_updcov_TemplClauseSeq_Result>, IPymtListClausesResequenceRepository
    {
        public PymtListClausesResequenceRepository() : base(ParProcNames.PymtListClausesResequence)
        {
        }
    }
    #endregion

    #region Payment LetterTemplates Maintain Clauses
    public class PymtMaintainClausesRepository : GenericSPRepository<PymtMaintainClausesEntity, npc_sp_par_getcov_clauselst_Result>, IPymtMaintainClausesRepository
    {
        public PymtMaintainClausesRepository() : base(ParProcNames.PymtMaintainClauses)
        {
        }
        protected override List<PymtMaintainClausesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_clauselst_Result> spResult)
        {
            return (from a in spResult
                    select new PymtMaintainClausesEntity
                    {
                        ClauseId = a.clause_id,
                        ClauseName = a.clause_name,
                        ClauseText = a.clause_Text,
                        BoldIndicator = a.bold_ind
                    }).ToList();
        }
    }

    public class PymtMaintainClausesDetailRepository : GenericSPRepository<PymtMaintainClausesEntity, npc_sp_par_getcov_clauseDetail_Result>, IPymtMaintainClausesDetailRepository
    {
        public PymtMaintainClausesDetailRepository() : base(ParProcNames.PymtMaintainClausesDetail)
        {
        }
        protected override List<PymtMaintainClausesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_clauseDetail_Result> spResult)
        {
            return (from a in spResult
                    select new PymtMaintainClausesEntity
                    {
                        ClauseId = a.clause_id,
                        ClauseName = a.clause_name,
                        ClauseText = a.clause_text,
                        BoldIndicator = a.No_column_name1
                    }).ToList();
        }
    }

    public class PymtMaintainClausesAUDRepository : GenericSPRepository<PymtMaintainClausesEntity, npc_sp_par_updcov_clauseDetail_Result>, IPymtMaintainClausesAUDRepository
    {
        public PymtMaintainClausesAUDRepository() : base(ParProcNames.PymtMaintainClausesAUD)
        {
        }
    }
    #endregion

    public class PymtPreviewRepository : GenericSPRepository<PymtPreviewEntity, npc_sp_par_getcov_LetterPreview_Result>, IPymtPreviewRepository
    {
        public PymtPreviewRepository() : base(ParProcNames.PymtPreview)
        {
        }
        protected override List<PymtPreviewEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcov_LetterPreview_Result> spResult)
        {
            return (from a in spResult
                    select new PymtPreviewEntity
                    {
                        Logo = a.logo,
                        Salutation = a.salutation,
                        Closing = a.closing,
                        Signature = a.signature,
                        ClauseText = a.clause_text,
                        CurrentDate = a.curdate,
                        BoldIndicator = a.bold_ind,
                        Signee = a.signee,
                        LetterTitle1 = a.letter_title_1,
                        LetterTitle2 = a.letter_title_2
                    }).ToList();
        }
    }
}