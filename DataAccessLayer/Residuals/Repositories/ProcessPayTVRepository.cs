using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    #region Process PayTV Maintenance
    public class ProcessPayTVRepository : GenericSPRepository<ProcessPayTVEntity, npc_sp_res_updTV_paytvlst_Result>, IProcessPayTVRepository
    {
        public ProcessPayTVRepository() : base(ResProcNames.ProcessPayTVList) { }

        protected override List<ProcessPayTVEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updTV_paytvlst_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPayTVEntity
                    {
                        ExhibitionPayTVId = a.exhibition_ptv_id,
                        ProductTitle = a.product_title,
                        TelecastDate = a.telecast_dt,
                        ExhibitionDate = a.exhibition_dt,
                        WGADueDate = a.wga_due_dt,
                        WGAComplete = a.wga_complete_ind == "1" ? "Yes" : "No",
                        DGADueDate = a.dga_due_dt,
                        DGAComplete = a.dga_complete_ind == "1" ? "Yes" : "No"
                    }).ToList();
        }
    }

    public class ProcessPayTVDetailRepository : GenericSPRepository<ProcessPayTVEntity, npc_sp_res_getTV_paytvdetail_Result>, IProcessPayTVDetailRepository
    {
        public ProcessPayTVDetailRepository() : base(ResProcNames.ProcessPayTVDetail) { }

        protected override List<ProcessPayTVEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_paytvdetail_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPayTVEntity
                    {
                        ProductTitle = a.product_title,
                        TelecastDate = a.telecast_dt,
                        ExhibitionDate = a.exhibition_dt,
                        WGADueDate = a.wga_due_dt,
                        WGACompleteIndicator = a.wga_complete_ind == "1" ? true : false,
                        DGADueDate = a.dga_due_dt,
                        DGACompleteIndicator = a.dga_complete_ind == "1" ? true : false
                    }).ToList();
        }
    }

    public class ProcessPayTVUpdateRepository : GenericSPRepository<ProcessPayTVEntity, npc_sp_res_updTV_paytvdetail_Result>, IProcessPayTVUpdateRepository
    {
        public ProcessPayTVUpdateRepository() : base(ResProcNames.ProcessPayTVAUD) { }
    }
    #endregion

    #region Process PayTV Subscriber Maintenance
    public class ProcessPayTVSubscriberRepository : GenericSPRepository<ProcessPayTVSubscriberEntity, npc_sp_res_getcon_tabsubmaint_lst_Result>, IProcessPayTVSubscriberRepository
    {
        public ProcessPayTVSubscriberRepository() : base(ResProcNames.ProcessPayTVSubscriberList) { }
    }

    public class ProcessPayTVSubscriberDetailRepository : GenericSPRepository<ProcessPayTVSubscriberDetailEntity, npc_sp_res_getcon_tabsubmaint_detail_Result>, IProcessPayTVSubscriberDetailRepository
    {
        public ProcessPayTVSubscriberDetailRepository() : base(ResProcNames.ProcessPayTVSubscriberDetail) { }

        protected override List<ProcessPayTVSubscriberDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getcon_tabsubmaint_detail_Result> spResult)
        {
            return (from a in spResult
                    select new ProcessPayTVSubscriberDetailEntity
                    {
                        ServiceTypeCode = a.service_type_cd,
                        ServiceType = a.service_type_nm,
                        SubscriberCount = a.subscriber_count,
                        SubscriberCountId = a.subscriber_count_id
                    }).ToList();
        }
    }

    public class ProcessPayTVSubscriberAUDRepository : GenericSPRepository<ProcessPayTVSubscriberEntity, npc_sp_res_updcon_tabsubmaint_detail_Result>, IProcessPayTVSubscriberAUDRepository
    {
        public ProcessPayTVSubscriberAUDRepository() : base(ResProcNames.ProcessPayTVSubscriberAUD) { }
    }

    public class ProcessPayTVSubscriberExtractRepository : GenericSPRepository<ProcessPayTVSubscriberEntity, npc_sp_res_getcon_tabsubmaint_lst_extract_net_Result>, IProcessPayTVSubscriberExtractRepository
    {
        public ProcessPayTVSubscriberExtractRepository() : base(ResProcNames.ProcessPayTVSubscriberExtract) { }
    }
    #endregion
}