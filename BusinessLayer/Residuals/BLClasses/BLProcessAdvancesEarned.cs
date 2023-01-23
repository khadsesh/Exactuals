using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

public class BLProcessAdvancesEarned : IBLProcessAdvancesEarned
{
    private readonly IProcessAdvancesEarnedListRepository _ProcessAdvancesEarnedListRepo;

    public BLProcessAdvancesEarned(IProcessAdvancesEarnedListRepository ProcessAdvancesEarnedListRepo)
    {
        _ProcessAdvancesEarnedListRepo = ProcessAdvancesEarnedListRepo;
    }

    public List<ProcessAdvancesEarnedGridModel> GetRecordList(ProcessAdvancesEarnedEntity searchContext, ExceptionMessage message)
    {
        return _ProcessAdvancesEarnedListRepo.GetSPData(new
        {
            @Ppreparer_str = searchContext.PreparerString,
            @Padvance_type_str = searchContext.AdvanceTypeString,
            @Pguild_str = searchContext.GuildString,
            @Pr2m_group_cd_str = searchContext.R2MGroupCodeString,
            @Pcalc_type_str = searchContext.CalculateTypeString,
            @Prpt_group_str = searchContext.ReportGroupString,
            @Pversion_id = searchContext.VersionId,
            @Pmfm_cd_str = searchContext.MFMCodeString,
            @Pdate_type = searchContext.DateTypeValue = searchContext.DateTypeValue == "A" ? null : searchContext.DateTypeValue,
            @Pdate_from = searchContext.FromDateFormatted,
            @Pdate_to = searchContext.ToDateFormatted,
            @Pcheck_number = searchContext.CheckNumber,
            @Pepisode_nbr = searchContext.EpisodeNumber,
            @Pproduct_id = searchContext.ProductId,
            @Pstk_id = searchContext.StakeholderId,
            @Pstk_role_id = searchContext.StakeholderRoleId
        }, false, message).EntityList;
    }
}