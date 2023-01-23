using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class PictureAnalysisResidualsRepository : GenericSPRepository<PictureAnalysisResidualsEntity, npc_sp_par_get_Res_Analysis_rpt_Result>, IPictureAnalysisResidualsRepository
    {
        public PictureAnalysisResidualsRepository() : base(ParProcNames.PictureAnalysisResidualsList)
        {
        }
        protected override List<PictureAnalysisResidualsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_Res_Analysis_rpt_Result> spResult)
        {
            return (from a in spResult
                    select new PictureAnalysisResidualsEntity
                    {
                        ProductId = a.product_id,
                        ProductTitle = a.product_Title,
                        GuildStakeholderRoleId = a.guild_Stk_role_id,
                        SName = a.sname,
                        VersionId = a.version_id,
                        DayId = a.day_id,
                        NoColumnName1 = a.No_column_name1,
                        ResidualsObligation = a.res_obligation,
                        ResidualsPension = a.res_pension,
                        ResidualsStatus = a.res_Status,
                        ParticipationObligation = a.part_obligation,
                        ParticipationPension = a.part_pension,
                        Difference = a.diff,
                        ProductCount = a.product_count,
                        NoColumnName2 = a.No_column_name2,
                        NoColumnName3 = a.No_column_name3,
                        NoColumnName4 = a.No_column_name4,
                        NoColumnName5 = a.No_column_name5,
                        Difference2 = a.diff2
                    }).ToList();
        }
    }
}